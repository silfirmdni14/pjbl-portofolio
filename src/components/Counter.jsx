import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const colorClass =
    count > 0 ? "counter-value--pos" :
    count < 0 ? "counter-value--neg" :
                "counter-value--zero";

  return (
    <div className="counter-card">
      <p className="counter-label">Interactive Counter</p>
      <div className={`counter-value ${colorClass}`}>{count}</div>
      <div className="counter-btns">
        <button className="btn btn-ghost  counter-btn-lg" onClick={() => setCount(c => c - 1)}>−</button>
        <button className="btn btn-primary counter-btn-lg" onClick={() => setCount(c => c + 1)}>+</button>
        <button className="btn btn-ghost"  style={{ fontSize: 13 }} onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;