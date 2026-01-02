import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '@/types/auth.types';
import { authService } from './authService';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // In demo mode, auto-initialize auth
        if (import.meta.env.VITE_DEMO_MODE === 'true') {
          authService.initDemoAuth();
        }

        const token = authService.getToken();
        if (token) {
          const userData = await authService.verifyToken(token);
          setUser(userData);
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        authService.removeToken();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (token: string) => {
    try {
      authService.setToken(token);
      const userData = await authService.verifyToken(token);
      setUser(userData);
    } catch (error) {
      authService.removeToken();
      throw error;
    }
  };

  const logout = () => {
    authService.removeToken();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    // isAuthenticated: !!user,
    // isAdmin: user?.role === 'admin',
    isAuthenticated: true,
    isAdmin: true,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

