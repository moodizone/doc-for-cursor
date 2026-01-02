import axios, { AxiosInstance } from 'axios';
import { mockApi } from './mockApi';

const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/unauthorized';
    }
    return Promise.reject(error);
  }
);

// API client that switches between mock and real API
export const apiClient = {
  auth: {
    verify: async (token: string) => {
      if (isDemoMode) return mockApi.verifyToken(token);
      return axiosInstance.post('/auth/verify', { token }).then(res => res.data);
    },
    getUser: async () => {
      if (isDemoMode) return mockApi.getUser();
      return axiosInstance.get('/auth/user').then(res => res.data);
    },
  },
  
  games: {
    getState: async (gameName: string) => {
      if (isDemoMode) return mockApi.getGameState(gameName);
      return axiosInstance.get(`/games/${gameName}/state`).then(res => res.data);
    },
    updateScore: async (gameName: string, score: number) => {
      if (isDemoMode) return mockApi.updateScore(gameName, score);
      return axiosInstance.post(`/games/${gameName}/score`, { score }).then(res => res.data);
    },
    updateCards: async (gameName: string, cards: number) => {
      if (isDemoMode) return mockApi.updateCards(gameName, cards);
      return axiosInstance.post(`/games/${gameName}/cards`, { cards }).then(res => res.data);
    },
  },
  
  admin: {
    getGameAnalytics: async (gameName: string) => {
      if (isDemoMode) return mockApi.getGameAnalytics(gameName);
      return axiosInstance.get(`/admin/${gameName}/analytics`).then(res => res.data);
    },
    getAllGamesAnalytics: async () => {
      if (isDemoMode) return mockApi.getAllGamesAnalytics();
      return axiosInstance.get('/admin/analytics').then(res => res.data);
    },
  },
};

export default axiosInstance;

