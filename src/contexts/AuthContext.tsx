import React, { useEffect, useState, createContext } from 'react';
import { User } from '../types/user';
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<void>;
  register: (name: string, phone: string, password: string, email?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem('flower_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);
  const login = async (phone: string, password: string) => {
    // Simulating login
    const stored = localStorage.getItem('flower_user');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.phone === phone) {
        setUser(parsed);
        return;
      }
    }
    // Mock login for demo if no user exists
    if (phone === '991234567' && password === '123456') {
      const mockUser: User = {
        id: '1',
        name: 'Demo User',
        phone,
        addresses: []
      };
      setUser(mockUser);
      localStorage.setItem('flower_user', JSON.stringify(mockUser));
      return;
    }
    throw new Error('Foydalanuvchi topilmadi');
  };
  const register = async (name: string, phone: string, password: string, email?: string) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      addresses: []
    };
    setUser(newUser);
    localStorage.setItem('flower_user', JSON.stringify(newUser));
  };
  const logout = () => {
    setUser(null);
    // localStorage.removeItem('flower_user'); // Keep for demo convenience
  };
  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = {
      ...user,
      ...data
    };
    setUser(updated);
    localStorage.setItem('flower_user', JSON.stringify(updated));
  };
  return <AuthContext.Provider value={{
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile
  }}>
      {children}
    </AuthContext.Provider>;
}