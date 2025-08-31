import { useRef } from "react";
import { useMainStore } from "../store/main-store";
import React from "react";

const UserDisplay = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const user = useMainStore((state) => state.user);
  return (
    <div style={{ border: "2px solid purple", padding: "10px", margin: "5px" }}>
      <h3>User Display Component</h3>
      <p>User: {user?.name || "Not logged in"}</p>
      <p style={{ color: "green" }}>Renders: {renderCount.current}</p>
    </div>
  );
};

export default UserDisplay;
