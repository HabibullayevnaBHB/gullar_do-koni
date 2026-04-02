import React, { useEffect, useState, createContext } from 'react';
import { ChildUser } from '../types/user';
interface ChildAuthContextType {
  user: ChildUser | null;
  isAuthenticated: boolean;
  login: (nickname: string) => Promise<void>;
  register: (data: Omit<ChildUser, 'id' | 'totalPoints' | 'level' | 'achievements' | 'gameHistory'>) => Promise<void>;
  logout: () => void;
  updatePoints: (points: number) => void;
}
export const ChildAuthContext = createContext<ChildAuthContextType | undefined>(undefined);
export function ChildAuthProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<ChildUser | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem('child_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);
  const login = async (nickname: string) => {
    // Simulating login - in real app would check password/backend
    // For this demo, we check localStorage or create a mock session if it matches stored data
    const stored = localStorage.getItem('child_user');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.nickname === nickname) {
        setUser(parsed);
        return;
      }
    }
    throw new Error('Foydalanuvchi topilmadi');
  };
  const register = async (data: Omit<ChildUser, 'id' | 'totalPoints' | 'level' | 'achievements' | 'gameHistory'>) => {
    const newUser: ChildUser = {
      ...data,
      id: crypto.randomUUID(),
      totalPoints: 0,
      level: 1,
      achievements: [],
      gameHistory: []
    };
    setUser(newUser);
    localStorage.setItem('child_user', JSON.stringify(newUser));
  };
  const logout = () => {
    setUser(null);
    // We don't clear localStorage 'child_user' so they can log back in,
    // but in a real app we'd clear the session token.
    // For this demo, we just clear state.
  };
  const updatePoints = (points: number) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      totalPoints: user.totalPoints + points
    };
    // Simple level up logic: every 100 points
    updatedUser.level = Math.floor(updatedUser.totalPoints / 100) + 1;
    setUser(updatedUser);
    localStorage.setItem('child_user', JSON.stringify(updatedUser));
  };
  return <ChildAuthContext.Provider value={{
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updatePoints
  }}>
      {children}
    </ChildAuthContext.Provider>;
}