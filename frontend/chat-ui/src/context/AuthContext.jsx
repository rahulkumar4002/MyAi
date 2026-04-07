import { createContext, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const signup = async (name, email, password) => {
    const parts = name.trim().split(" ");
    const Firstname = parts[0];
    const Lastname = parts.slice(1).join(" ") || " ";

    return axios.post("http://localhost:3000/api/v1/user/signup", {
      Firstname,
      Lastname,
      email,
      password
    });
  };

  const login = async (email, password) => {
    return axios.post(
      "http://localhost:3000/api/v1/user/login",
      { email, password },
      { withCredentials: true } // 🔥 VERY IMPORTANT
    );
  };

  const logout = async () => {
    return axios.post(
      "http://localhost:3000/api/v1/user/logout",
      {},
      { withCredentials: true }
    );
  };

  return (
    <AuthContext.Provider value={{ signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
