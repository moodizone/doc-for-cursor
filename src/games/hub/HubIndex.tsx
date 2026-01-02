import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GameLayout } from '@/components/layout/GameLayout';
import { GAMES } from '@/games/games.config';
import { useAuth } from '@/lib/hooks/useAuth';
import { Gamepad2 } from 'lucide-react';

export const HubIndex: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const handleGameClick = (gamePath: string) => {
    navigate(gamePath);
  };

  return (
    <GameLayout showBackButton={false}>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-12 h-12 text-indigo-600" />
            <h1 className="text-5xl font-bold text-gray-800">Game Hub</h1>
          </div>
          <p className="text-xl text-gray-600">
            Welcome, {user?.username}! Choose a game to play
          </p>
          {isAdmin && (
            <button
              onClick={() => navigate('/admin')}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-colors"
            >
              Go to Admin Dashboard
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {GAMES.map((game) => (
            <button
              key={game.id}
              onClick={() => handleGameClick(game.path)}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="p-8 text-center">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                  {game.thumbnail}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {game.displayName}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {game.description}
                </p>
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                  {game.category}
                </span>
              </div>
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 font-semibold group-hover:from-indigo-600 group-hover:to-purple-700 transition-all">
                Play Now
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              How to Play
            </h2>
            <div className="text-left space-y-2 text-gray-700">
              <p>🎮 Select any game to start playing</p>
              <p>🏆 Earn points and cards as you play</p>
              <p>🎯 Complete challenges to level up</p>
              <p>📊 Track your progress in real-time</p>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};

