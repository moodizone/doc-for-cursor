import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/lib/auth/ProtectedRoute';
import { ErrorPage } from '@/pages/ErrorPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { HubIndex } from '@/games/hub/HubIndex';

// Lazy load game components
const ButtonClickerGame = lazy(() => import('@/games/hub/button-clicker'));
const ColorMatchGame = lazy(() => import('@/games/hub/color-match'));
const MemoryTestGame = lazy(() => import('@/games/hub/memory-test'));
const QuickReflexGame = lazy(() => import('@/games/hub/quick-reflex'));

// Lazy load admin components
const AdminIndex = lazy(() => import('@/admin/pages/AdminIndex').then(module => ({ default: module.AdminIndex })));
const GameAdminPanel = lazy(() => import('@/admin/pages/GameAdminPanel').then(module => ({ default: module.GameAdminPanel })));

// Loading fallback component
const LoadingFallback: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
      <p className="text-gray-600 text-lg">Loading...</p>
    </div>
  </div>
);

// Wrapper component for Suspense
const SuspenseWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<LoadingFallback />}>
    {children}
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/hub" replace />,
      },
      {
        path: 'hub',
        children: [
          {
            index: true,
            element: <HubIndex />,
          },
          {
            path: 'button-clicker',
            element: (
              <SuspenseWrapper>
                <ButtonClickerGame />
              </SuspenseWrapper>
            ),
          },
          {
            path: 'color-match',
            element: (
              <SuspenseWrapper>
                <ColorMatchGame />
              </SuspenseWrapper>
            ),
          },
          {
            path: 'memory-test',
            element: (
              <SuspenseWrapper>
                <MemoryTestGame />
              </SuspenseWrapper>
            ),
          },
          {
            path: 'quick-reflex',
            element: (
              <SuspenseWrapper>
                <QuickReflexGame />
              </SuspenseWrapper>
            ),
          },
        ],
      },
      {
        path: 'admin',
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute requireAdmin>
                <SuspenseWrapper>
                  <AdminIndex />
                </SuspenseWrapper>
              </ProtectedRoute>
            ),
          },
          {
            path: ':gameName',
            element: (
              <ProtectedRoute requireAdmin>
                <SuspenseWrapper>
                  <GameAdminPanel />
                </SuspenseWrapper>
              </ProtectedRoute>
            ),
          },
        ],
      },
      {
        path: 'unauthorized',
        element: <UnauthorizedPage />,
      },
      {
        path: 'not-found',
        element: <NotFoundPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
], {
  basename: '/',
});

