import { createContext, useState } from "react";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // REGISTER
  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find((u) => u.email === userData.email);

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    // Automatically login after registration
    const loggedInUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    setUser(loggedInUser);
  };

  // LOGIN
  const login = (credentials) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
      (u) =>
        u.email === credentials.email && u.password === credentials.password,
    );

    if (!existingUser) {
      throw new Error("Invalid email or password");
    }

    const loggedInUser = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
    };

    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    setUser(loggedInUser);
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
