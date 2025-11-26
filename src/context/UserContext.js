// src/context/UserContext.js
import React, { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]); // store registered users
  const [currentUser, setCurrentUser] = useState(null); // logged in user

  const register = (name, email, password) => {
    const exists = users.find((u) => u.email === email);
    if (exists) return { success: false, message: "User already exists!" };

    const newUser = { name, email, password };
    setUsers([...users, newUser]);
    return { success: true };
  };

  const login = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return { success: false, message: "Please register first!" };

    setCurrentUser(user);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <UserContext.Provider value={{ users, currentUser, register, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
