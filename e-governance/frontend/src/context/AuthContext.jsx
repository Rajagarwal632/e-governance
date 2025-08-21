import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    // Load user from localStorage on refresh
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // ✅ Login function (calls backend)
  const login = async (username, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      const loggedUser = {
        username,
        role: res.data.role,
        token: res.data.token,
      };

      setUser(loggedUser);
      localStorage.setItem("user", JSON.stringify(loggedUser));

      // Redirect based on role
      if (res.data.role === "admin") navigate("/admin");
      else if (res.data.role === "faculty") navigate("/faculty");
      else if (res.data.role === "hod") navigate("/hod");
      else if (res.data.role === "iqac") navigate("/iqac");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // ✅ Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use context
export const useAuth = () => useContext(AuthContext);
