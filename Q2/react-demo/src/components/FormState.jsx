import { useState } from "react";

export default function FormState() {
  const [data, setData] = useState({ name: "", email: "" });
  const handle = e => setData({ ...data, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    alert(JSON.stringify(data));
  };
  return (
    <form onSubmit={submit}>
      <h4>Form with useState</h4>
      <input name="name" onChange={handle} value={data.name} placeholder="Name" className="form-control mb-2" />
      <input name="email" onChange={handle} value={data.email} placeholder="Email" className="form-control mb-2" />
      <button className="btn btn-success">Submit</button>
    </form>
  );
}
