import { apiClient } from '@/lib/api/client';
import { User } from '@/types/auth.types';

const TOKEN_KEY = 'access_token';

export const authService = {
  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  setToken: (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  removeToken: (): void => {
    localStorage.removeItem(TOKEN_KEY);
  },

  verifyToken: async (token: string): Promise<User> => {
    try {
      const response = await apiClient.auth.verify(token);
      if (response.success && response.data.user) {
        return response.data.user;
      }
      throw new Error('Invalid token');
    } catch (error) {
      throw new Error('Token verification failed');
    }
  },

  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await apiClient.auth.getUser();
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Failed to get user');
    } catch (error) {
      throw new Error('Failed to get user');
    }
  },

  // Demo mode: Auto-login with mock token
  initDemoAuth: (): void => {
    const existingToken = authService.getToken();
    if (!existingToken) {
      // Auto-login as player in demo mode
      authService.setToken('demo_token');
    }
  },
};


