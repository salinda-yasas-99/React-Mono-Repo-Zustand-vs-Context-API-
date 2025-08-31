import { useRef } from "react";
import { useMainStore } from "../store/main-store";

const ThemeDisplay = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const theme = useMainStore((state) => state.theme);
  const backgroundColor = theme === "dark" ? "#333" : "#fff";
  const textColor = theme === "dark" ? "#fff" : "#000";

  return (
    <div
      style={{
        border: "2px solid green",
        padding: "10px",
        margin: "5px",
        backgroundColor: backgroundColor,
        color: textColor,
      }}
    >
      <h3>Theme Display Component</h3>
      <p>Current theme: {theme}</p>
      <p style={{ color: "green" }}>Renders: {renderCount.current}</p>
    </div>
  );
};

export default ThemeDisplay;
