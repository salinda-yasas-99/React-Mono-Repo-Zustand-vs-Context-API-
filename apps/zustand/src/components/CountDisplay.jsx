import { useRef } from "react";
import { useMainStore } from "../store/main-store";

const CountDisplay = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const count = useMainStore((state) => state.count);
  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "5px" }}>
      <h3>Count Display Component</h3>
      <p>Count: {count}</p>
      <p style={{ color: "green" }}>Renders: {renderCount.current}</p>
    </div>
  );
};

export default CountDisplay;
