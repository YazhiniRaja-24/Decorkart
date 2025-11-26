// import React, { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [users, setUsers] = useState([]); // registered users
//   const [user, setUser] = useState(null); // logged-in user

//   const register = (newUser) => {
//     const exists = users.find(u => u.email === newUser.email);
//     if (exists) return { success: false, message: "User already registered!" };
//     setUsers([...users, newUser]);
//     return { success: true, message: "Registration successful!" };
//   };

//   const login = (email, password) => {
//     const existingUser = users.find(u => u.email === email && u.password === password);
//     if (!existingUser) return { success: false, message: "User not registered or wrong password!" };
//     setUser(existingUser);
//     return { success: true, message: "Login successful!" };
//   };

//   const logout = () => setUser(null);

//   return (
//     <AuthContext.Provider value={{ users, user, register, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const register = (name, email, password) => {
    const newUser = { name, username: email.split("@")[0], email };
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const login = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.email === email) {
      setUser(savedUser);
      return true;
    } else {
      alert("Invalid login credentials");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
