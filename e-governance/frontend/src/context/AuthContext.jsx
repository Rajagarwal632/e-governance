import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Fake login function
  const login = (username, password, role) => {
    // In real backend → verify from DB
    if (username && password) {
      const loggedUser = { username, role };
      setUser(loggedUser);

      // Redirect based on role
      if (role === "admin") navigate("/admin");
      else if (role === "faculty") navigate("/faculty");
      else if (role === "hod") navigate("/hod");
      else if (role === "iqac") navigate("/iqac");
    }
  };

  const logout = () => {
    setUser(null);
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
