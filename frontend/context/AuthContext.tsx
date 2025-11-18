import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockLogin, mockRegister } from '../services/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string, role: UserRole) => Promise<void>;
  register: (
    email: string, 
    pass: string, 
    nombre: string, 
    role: UserRole,
    telefono: string,
    ubicacion: string,
    distrito: string
  ) => Promise<void>;
  logout: () => void;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('pesca-directa-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Failed to parse user from localStorage", err);
      localStorage.removeItem('pesca-directa-user');
    } finally {
        setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string, role: UserRole) => {
    setLoading(true);
    setError(null);
    try {
      const userData = await mockLogin(email, pass, role);
      setUser(userData);
      localStorage.setItem('pesca-directa-user', JSON.stringify(userData));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  
  const register = async (
    email: string, 
    pass: string, 
    nombre: string, 
    role: UserRole,
    telefono: string,
    ubicacion: string,
    distrito: string
  ) => {
    setLoading(true);
    setError(null);
    try {
      const userData = await mockRegister(email, pass, nombre, role, telefono, ubicacion, distrito);
      setUser(userData);
      localStorage.setItem('pesca-directa-user', JSON.stringify(userData));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pesca-directa-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, error }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
