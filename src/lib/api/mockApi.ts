import { User, AuthResponse } from '@/types/auth.types';
import { GameState, GameAnalytics } from '@/types/game.types';
import { ApiResponse } from '@/types/api.types';
import { sleep } from '@/lib/utils';

// Mock user data
const MOCK_USER: User = {
  id: '1',
  username: 'DemoPlayer',
  email: 'demo@winka.com',
  cards: 150,
  score: 2850,
  role: 'player',
};

const MOCK_ADMIN_USER: User = {
  id: '2',
  username: 'AdminUser',
  email: 'admin@winka.com',
  cards: 500,
  score: 9999,
  role: 'admin',
};

// Mock game states
const mockGameStates: Record<string, GameState> = {
  'button-clicker': { score: 450, cards: 12, completed: true },
  'color-match': { score: 320, cards: 8, completed: false },
  'memory-test': { score: 680, cards: 15, completed: true },
  'quick-reflex': { score: 890, cards: 20, completed: true },
};

// Mock analytics data
const generateMockAnalytics = (gameName: string): GameAnalytics => {
  const baseMultiplier = Math.random();
  return {
    gameName,
    totalPlays: Math.floor(1000 + baseMultiplier * 5000),
    uniquePlayers: Math.floor(300 + baseMultiplier * 1500),
    averageScore: Math.floor(500 + baseMultiplier * 1000),
    averageTimeSpent: Math.floor(120 + baseMultiplier * 300),
    completionRate: Math.floor(60 + baseMultiplier * 35),
    dailyPlays: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      plays: Math.floor(50 + Math.random() * 200),
    })),
    topScores: Array.from({ length: 5 }, (_, i) => ({
      username: `Player${i + 1}`,
      score: Math.floor(1000 - i * 150 + Math.random() * 100),
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    })),
  };
};

export const mockApi = {
  // Auth endpoints
  verifyToken: async (token: string): Promise<ApiResponse<AuthResponse>> => {
    await sleep(300);
    
    const isAdmin = token === 'admin_token';
    const user = isAdmin ? MOCK_ADMIN_USER : MOCK_USER;
    
    return {
      success: true,
      data: {
        success: true,
        user,
        token,
      },
    };
  },

  getUser: async (): Promise<ApiResponse<User>> => {
    await sleep(200);
    const token = localStorage.getItem('access_token');
    const isAdmin = token === 'admin_token';
    
    return {
      success: true,
      data: isAdmin ? MOCK_ADMIN_USER : MOCK_USER,
    };
  },

  // Game endpoints
  getGameState: async (gameName: string): Promise<ApiResponse<GameState>> => {
    await sleep(250);
    
    return {
      success: true,
      data: mockGameStates[gameName] || {
        score: 0,
        cards: 0,
        completed: false,
      },
    };
  },

  updateScore: async (gameName: string, score: number): Promise<ApiResponse<{ score: number }>> => {
    await sleep(300);
    
    if (mockGameStates[gameName]) {
      mockGameStates[gameName].score = score;
    }
    
    return {
      success: true,
      data: { score },
      message: 'Score updated successfully',
    };
  },

  updateCards: async (gameName: string, cards: number): Promise<ApiResponse<{ cards: number }>> => {
    await sleep(300);
    
    if (mockGameStates[gameName]) {
      mockGameStates[gameName].cards = cards;
    }
    
    return {
      success: true,
      data: { cards },
      message: 'Cards updated successfully',
    };
  },

  // Admin endpoints
  getGameAnalytics: async (gameName: string): Promise<ApiResponse<GameAnalytics>> => {
    await sleep(400);
    
    return {
      success: true,
      data: generateMockAnalytics(gameName),
    };
  },

  getAllGamesAnalytics: async (): Promise<ApiResponse<GameAnalytics[]>> => {
    await sleep(500);
    
    const games = ['button-clicker', 'color-match', 'memory-test', 'quick-reflex'];
    
    return {
      success: true,
      data: games.map(game => generateMockAnalytics(game)),
    };
  },
};


