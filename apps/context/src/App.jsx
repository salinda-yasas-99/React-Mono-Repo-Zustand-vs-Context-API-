import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import RenderDemo from "./components/RenderDemo";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <RenderDemo />
    </>
  );
}

export default App;
