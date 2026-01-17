import { useState } from "react";
import "./App.css";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState("");

  const findGreatest = () => {
    setResult(Math.max(Number(a), Number(b), Number(c)));
  };

  return (
    <div className="app">
      <h2>Greatest of Three Numbers</h2>

      <input placeholder="Enter A" onChange={(e) => setA(e.target.value)} />
      <input placeholder="Enter B" onChange={(e) => setB(e.target.value)} />
      <input placeholder="Enter C" onChange={(e) => setC(e.target.value)} />

      <button onClick={findGreatest}>Find Greatest</button>

      <div className="output">Greatest Number: {result}</div>
    </div>
  );
}

export default App;
