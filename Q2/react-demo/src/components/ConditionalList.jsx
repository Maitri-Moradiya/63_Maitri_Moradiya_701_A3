import { useState } from "react";

function Item({ text }) {
  return <li>{text}</li>;
}

export default function ConditionalList() {
  const [show, setShow] = useState(true);
  const fruits = ["Apple", "Banana", "Cherry"];

  return (
    <div>
      <h4>Conditional + List Example</h4>
      <button className="btn btn-primary mb-2" onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
      {show && (
        <ul>
          {fruits.map((f, i) => (
            <Item key={i} text={f} />
          ))}
        </ul>
      )}
    </div>
  );
}
