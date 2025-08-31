import { create } from "zustand";

export const useMainStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  theme: "light",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
  user: null,
  login: (id, name) => set(() => ({ user: { id, name } })),
  logout: () => set(() => ({ user: null })),
}));
