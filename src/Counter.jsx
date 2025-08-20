import { useState } from "react";
import Button from "./Button";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {count}</h1>
      <Button color="green" onClick={increment}>Increment</Button>
      <Button color="red" onClick={decrement}>Decrement</Button>
      <Button color="gray" onClick={reset}>Reset</Button>
    </div>
  );
}

export default App;
