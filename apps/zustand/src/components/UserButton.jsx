import { useMainStore } from "../store/main-store";

import React from "react";

const UserButton = () => {
  const user = useMainStore((state) => state.user);
  const login = useMainStore((state) => state.login);
  const logout = useMainStore((state) => state.logout);
  return (
    <button onClick={user ? logout : () => login("123", "John")}>
      {user ? "Logout" : "Login"}
    </button>
  );
};

export default UserButton;
