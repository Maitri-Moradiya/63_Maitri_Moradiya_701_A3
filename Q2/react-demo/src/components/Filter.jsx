import { useState } from "react";

export default function Filter() {
  const [q, setQ] = useState("");
  const data = ["Apple", "Mango", "Banana", "Grapes"];
  const filtered = data.filter(d => d.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <h4>Live Data Filtering</h4>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..." className="form-control mb-2" />
      <ul>
        {filtered.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </div>
  );
}
