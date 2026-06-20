"use client";
import { useState } from "react";
export default function Bad() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Count</button>
      <p>The Count is {count}</p>
    </div>
  );
}
