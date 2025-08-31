import React from "react";
import { useRef } from "react";
import { useMainContext } from "../contexts/main-context";

const DisplayUser = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const { user } = useMainContext();
  return (
    <div style={{ border: "2px solid purple", padding: "10px", margin: "5px" }}>
      <h3>User Display Component</h3>
      <p>User: {user?.name || "Not logged in"}</p>
      <p style={{ color: "red" }}>Renders: {renderCount.current}</p>
    </div>
  );
};

export default DisplayUser;
