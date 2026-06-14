// ============================================================
// 心灵守护站 - 认证上下文
// ============================================================
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, GradeLevel, UserRole } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (studentId: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

export interface RegisterData {
  studentId: string;
  name: string;
  password: string;
  grade: GradeLevel;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType>(null!);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mg_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (studentId: string, _password: string) => {
    // Mock: 匹配学号
    const found = mockUsers.find(u => u.studentId === studentId);
    if (found) {
      setUser(found);
      localStorage.setItem('mg_user', JSON.stringify(found));
      return true;
    }
    // 注册过的用户从localStorage恢复
    const registered = localStorage.getItem(`mg_registered_${studentId}`);
    if (registered) {
      const parsed = JSON.parse(registered);
      setUser(parsed);
      localStorage.setItem('mg_user', JSON.stringify(parsed));
      return true;
    }
    return false;
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const newUser: User = {
      id: `u_${Date.now()}`,
      name: data.name,
      role: data.role,
      grade: data.grade,
      studentId: data.studentId,
    };
    localStorage.setItem(`mg_registered_${data.studentId}`, JSON.stringify(newUser));
    setUser(newUser);
    localStorage.setItem('mg_user', JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('mg_user');
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('mg_user', JSON.stringify(updated));
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
