import { createContext, useContext, useState } from "react";

export const MainContext = createContext(null);

MainContext.displayName = "MainContext";

export function MainContextProvider({ children }) {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");
  const [user, setUser] = useState(null);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  const login = (id, name) => setUser({ id, name });
  const logout = () => setUser(null);

  const value = {
    count,
    theme,
    user,
    increment,
    decrement,
    toggleTheme,
    login,
    logout,
  };

  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export function useMainContext() {
  const context = useContext(MainContext);
  if (!context) {
    throw new Error("useMainContext must be used within a MainContextProvider");
  }
  return context;
}
