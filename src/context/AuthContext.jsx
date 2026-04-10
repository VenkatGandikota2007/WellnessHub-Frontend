import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("wellnessUser");
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (savedUsers.length === 0) {
      const defaultAdmin = {
        name: "Admin",
        email: "admin@example.com",
        password: "admin123",
        role: "admin"
      };
      localStorage.setItem("users", JSON.stringify([defaultAdmin]));
    }

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data && response.data.id) {
        localStorage.setItem("wellnessUser", JSON.stringify(response.data));
        setUser(response.data);
        return response.data;
      }
      return false;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  };

  const register = async (name, email, password, role = "student") => {
    try {
      const response = await api.post('/auth/signup', { name, email, password, role });
      if (response.data && response.data.id) {
        localStorage.setItem("wellnessUser", JSON.stringify(response.data));
        setUser(response.data);
        return response.data;
      }
      return false;
    } catch (error) {
      console.error("Registration failed", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("wellnessUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}