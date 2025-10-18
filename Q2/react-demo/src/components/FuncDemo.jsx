export default function FuncDemo() {
  function Message({ name }) {
    return <h5>Hello {name}!</h5>;
  }
  return (
    <div>
      <h4>Function Component Example</h4>
      <Message name="Maitri" />
    </div>
  );
}
