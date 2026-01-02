export interface User {
  id: string;
  username: string;
  email: string;
  cards: number;
  score: number;
  role: 'player' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  user: User;
  token: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
}


