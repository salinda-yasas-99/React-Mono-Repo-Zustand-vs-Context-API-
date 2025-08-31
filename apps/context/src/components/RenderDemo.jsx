import { useMainContext } from "../contexts/main-context";
import Button from "../../../../packages/ui/src/Button";
import CountDisplay from "../components/CountDisplay";
import ThemeDisplay from "../components/ThemeDisplay";
import DisplayUser from "../components/DisplayUser";

const RenderDemo = () => {
  const { increment, decrement, toggleTheme, login, logout, user } =
    useMainContext();

  return (
    <div
      style={{ border: "3px solid orange", padding: "15px", margin: "10px" }}
    >
      <h2>Context API Re-render Demo</h2>
      <p>
        <strong>Problem:</strong> ALL components re-render when ANY state
        changes!
      </p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Button onClick={increment}>+1 Count</Button>
        <Button onClick={decrement}>-1 Count</Button>
        <Button onClick={toggleTheme}>Toggle Theme</Button>
        <Button onClick={user ? logout : () => login("123", "John")}>
          {user ? "Logout" : "Login"}
        </Button>
      </div>

      <CountDisplay />
      <ThemeDisplay />
      <DisplayUser />
    </div>
  );
};

export default RenderDemo;
