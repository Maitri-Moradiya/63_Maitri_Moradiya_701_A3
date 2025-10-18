import { useRef } from "react";

export default function FormRef() {
  const nameRef = useRef();
  const emailRef = useRef();

  const submit = e => {
    e.preventDefault();
    alert(`${nameRef.current.value} - ${emailRef.current.value}`);
  };

  return (
    <form onSubmit={submit}>
      <h4>Form with useRef</h4>
      <input ref={nameRef} placeholder="Name" className="form-control mb-2" />
      <input ref={emailRef} placeholder="Email" className="form-control mb-2" />
      <button className="btn btn-success">Submit</button>
    </form>
  );
}
