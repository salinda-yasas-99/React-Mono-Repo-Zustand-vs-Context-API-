import { useMainStore } from "../store/main-store";
import CountDisplay from "../components/CountDisplay";
import ThemeDisplay from "./ThemeDisplay";
import UserDisplay from "../components/UserDisplay";
import UserButton from "../components/UserButton";
import Button from "../../../../packages/ui/src/Button";

export default function RenderDemo() {
  const increment = useMainStore((state) => state.increment);
  const decrement = useMainStore((state) => state.decrement);
  const toggleTheme = useMainStore((state) => state.toggleTheme);

  return (
    <div
      style={{ border: "3px solid orange", padding: "15px", margin: "10px" }}
    >
      <h2>Zustand Re-render Demo</h2>
      <p>
        <strong>Benefit:</strong> Only components using changed state re-render!
      </p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Button onClick={increment}>+1 Count</Button>
        <Button onClick={decrement}>-1 Count</Button>
        <Button onClick={toggleTheme}>Toggle Theme</Button>
        <UserButton />
      </div>

      <CountDisplay />
      <ThemeDisplay />
      <UserDisplay />
    </div>
  );
}
