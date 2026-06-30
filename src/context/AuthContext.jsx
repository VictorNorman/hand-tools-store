import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = [
  { id: 1, email: 'john@example.com', password: 'password123', name: 'John Builder', role: 'user' },
  { id: 2, email: 'admin@ironclad.com', password: 'admin123', name: 'Admin User', role: 'admin' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(email, password) {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safe } = found;
      setUser(safe);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  }

  function guestLogin() {
    setUser({ id: 0, name: 'Guest', email: '', role: 'guest' });
  }

  function register(name, email, password) {
    const exists = MOCK_USERS.find(u => u.email === email);
    if (exists) {
      return { success: false, error: 'An account with that email already exists.' };
    }
    const newUser = { id: Date.now(), name, email, role: 'user' };
    setUser(newUser);
    return { success: true };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, guestLogin, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
