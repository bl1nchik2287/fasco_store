import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("fasco_user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  function signup(name, email, password) {
    const newUser = { name, email, password };
    localStorage.setItem("fasco_registered_user", JSON.stringify(newUser));
    localStorage.setItem("fasco_user", JSON.stringify({ name, email }));
    setUser({ name, email });
  }

  function login(email, password) {
    const saved = JSON.parse(localStorage.getItem("fasco_registered_user"));
    if (!saved || saved.email !== email || saved.password !== password) {
      throw new Error("Неверный email или пароль");
    }
    localStorage.setItem("fasco_user", JSON.stringify({ name: saved.name, email: saved.email }));
    setUser({ name: saved.name, email: saved.email });
  }

  function logout() {
    localStorage.removeItem("fasco_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, isAuth: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
