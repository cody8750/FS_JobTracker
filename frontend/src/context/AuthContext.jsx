import { createContext, useState } from "react";
import API from "../config/api";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // REGISTER
  const register = async (formData) => {
    const res = await API.post("/auth/register", formData);
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  // LOGIN
  const login = async (formData) => {
    const res = await API.post("/auth/login", formData);
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;