import { useRef } from "react";
import { useMainContext } from "../contexts/main-context";
import React from "react";

const CountDisplay = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const { count } = useMainContext();

  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "5px" }}>
      <h3>Count Display Component</h3>
      <p>Count: {count}</p>
      <p style={{ color: "red" }}>Renders: {renderCount.current}</p>
    </div>
  );
};

export default CountDisplay;
