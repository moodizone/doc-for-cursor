import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import { GameAnalytics } from '@/types/game.types';

export const useGameAnalytics = (gameName: string) => {
  return useQuery<GameAnalytics>({
    queryKey: ['gameAnalytics', gameName],
    queryFn: async () => {
      const response = await apiClient.admin.getGameAnalytics(gameName);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAllGamesAnalytics = () => {
  return useQuery<GameAnalytics[]>({
    queryKey: ['allGamesAnalytics'],
    queryFn: async () => {
      const response = await apiClient.admin.getAllGamesAnalytics();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};


