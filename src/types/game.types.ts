import { ComponentType } from 'react';

export interface GameConfig {
  id: string;
  name: string;
  displayName: string;
  description: string;
  thumbnail: string;
  category: string;
  path: string;
  component: () => Promise<{ default: ComponentType }>;
  adminComponent: () => Promise<{ default: ComponentType }>;
}

export interface GameState {
  score: number;
  cards: number;
  completed: boolean;
  lastPlayed?: string;
}

export interface GameAnalytics {
  gameName: string;
  totalPlays: number;
  uniquePlayers: number;
  averageScore: number;
  averageTimeSpent: number;
  completionRate: number;
  dailyPlays: Array<{
    date: string;
    plays: number;
  }>;
  topScores: Array<{
    username: string;
    score: number;
    date: string;
  }>;
}


