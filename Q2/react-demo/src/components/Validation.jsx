import { useState } from "react";

export default function Validation() {
  const [email, setEmail] = useState("");
  const valid = /\S+@\S+\.\S+/.test(email);

  return (
    <div>
      <h4>Live Validation</h4>
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        className={`form-control mb-2 ${email && (valid ? "is-valid" : "is-invalid")}`}
      />
      <button className="btn btn-primary" disabled={!valid}>Submit</button>
    </div>
  );
}
