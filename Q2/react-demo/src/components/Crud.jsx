import { useEffect, useState } from "react";
import axios from "axios";
const API = "http://localhost:4000/api/items";

export default function Crud() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", qty: "" });
  const [edit, setEdit] = useState(null);

  const load = async () => setItems((await axios.get(API)).data);
  useEffect(() => { load(); }, []);

  const save = async e => {
    e.preventDefault();
    if (edit)
      await axios.put(`${API}/${edit.id}`, form);
    else
      await axios.post(API, form);
    setForm({ name: "", qty: "" });
    setEdit(null);
    load();
  };

  const del = async id => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  const startEdit = item => {
    setEdit(item);
    setForm({ name: item.name, qty: item.qty });
  };

  return (
    <div>
      <h4>CRUD with Express API</h4>
      <form onSubmit={save}>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="form-control mb-2" />
        <input value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} placeholder="Qty" className="form-control mb-2" />
        <button className="btn btn-success">{edit ? "Update" : "Add"}</button>
      </form>

      <ul className="mt-3">
        {items.map(i => (
          <li key={i.id}>
            {i.name} ({i.qty})
            <button className="btn btn-sm btn-primary ms-2" onClick={() => startEdit(i)}>Edit</button>
            <button className="btn btn-sm btn-danger ms-2" onClick={() => del(i.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
