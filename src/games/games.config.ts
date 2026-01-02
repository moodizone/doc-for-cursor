import { GameConfig } from '@/types/game.types';

export const GAMES: GameConfig[] = [
  {
    id: 'button-clicker',
    name: 'button-clicker',
    displayName: 'Button Clicker',
    description: 'Click the button as fast as you can to earn points and cards!',
    thumbnail: '🖱️',
    category: 'Casual',
    path: '/hub/button-clicker',
    component: () => import('./hub/button-clicker'),
    adminComponent: () => import('@/admin/pages/GameAdminPanel').then(module => ({
      default: () => module.GameAdminPanel({ gameName: 'button-clicker' })
    })),
  },
  {
    id: 'color-match',
    name: 'color-match',
    displayName: 'Color Match',
    description: 'Match the colors correctly to build your streak and earn rewards!',
    thumbnail: '🎨',
    category: 'Puzzle',
    path: '/hub/color-match',
    component: () => import('./hub/color-match'),
    adminComponent: () => import('@/admin/pages/GameAdminPanel').then(module => ({
      default: () => module.GameAdminPanel({ gameName: 'color-match' })
    })),
  },
  {
    id: 'memory-test',
    name: 'memory-test',
    displayName: 'Memory Test',
    description: 'Test your memory by remembering and repeating number sequences!',
    thumbnail: '🧠',
    category: 'Brain Training',
    path: '/hub/memory-test',
    component: () => import('./hub/memory-test'),
    adminComponent: () => import('@/admin/pages/GameAdminPanel').then(module => ({
      default: () => module.GameAdminPanel({ gameName: 'memory-test' })
    })),
  },
  {
    id: 'quick-reflex',
    name: 'quick-reflex',
    displayName: 'Quick Reflex',
    description: 'Click targets as quickly as possible to test your reflexes!',
    thumbnail: '⚡',
    category: 'Action',
    path: '/hub/quick-reflex',
    component: () => import('./hub/quick-reflex'),
    adminComponent: () => import('@/admin/pages/GameAdminPanel').then(module => ({
      default: () => module.GameAdminPanel({ gameName: 'quick-reflex' })
    })),
  },
];

export const getGameByName = (name: string): GameConfig | undefined => {
  return GAMES.find(game => game.name === name);
};


