import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage("user", null);

  const login = (email, password) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const found = storedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      setUser(found);
      return true;
    }

    return false;
  };

  const register = (data) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    storedUsers.push(data);
    localStorage.setItem("users", JSON.stringify(storedUsers));
    setUser(data);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
