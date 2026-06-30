import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthContextType, AuthResult, User, UserRole } from '../types';

interface MockUser {
  id: number;
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

const MOCK_USERS: MockUser[] = [
  { id: 1, email: 'john@example.com', password: 'password123', name: 'John Builder', role: 'user' },
  { id: 2, email: 'admin@ironclad.com', password: 'admin123', name: 'Admin User', role: 'admin' },
];

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  function login(email: string, password: string): AuthResult {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safe } = found;
      void _;
      setUser(safe);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  }

  function guestLogin(): void {
    setUser({ id: 0, name: 'Guest', email: '', role: 'guest' });
  }

  function register(name: string, email: string, password: string): AuthResult {
    void password;
    const exists = MOCK_USERS.find(u => u.email === email);
    if (exists) {
      return { success: false, error: 'An account with that email already exists.' };
    }
    const newUser: User = { id: Date.now(), name, email, role: 'user' };
    setUser(newUser);
    return { success: true };
  }

  function logout(): void {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, guestLogin, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
