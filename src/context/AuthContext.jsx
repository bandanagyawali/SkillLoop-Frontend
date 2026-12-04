
import { createContext, useContext, useState } from "react";
import { initialUsers } from "../data/users";

const AuthContext = createContext(null);

const USER_KEY = "skillloop_demo_user";

function getSavedUser() {
  try {
    const savedUser =
      localStorage.getItem(USER_KEY) ||
      sessionStorage.getItem(USER_KEY);

    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
    return null;
  }
}

function getSafeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  function login(email, password, rememberMe = true) {
    const matchedUser = initialUsers.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        error: "Invalid email or password. Please use a demo account.",
      };
    }

    const safeUser = getSafeUser(matchedUser);

    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(USER_KEY, JSON.stringify(safeUser));

    setUser(safeUser);

    return { success: true, user: safeUser };
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
