import React, { useState } from 'react';
import { GameLayout } from '@/components/layout/GameLayout';
import { apiClient } from '@/lib/api/client';

export const ButtonClickerGame: React.FC = () => {
  const [clicks, setClicks] = useState(0);
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState(0);

  const handleClick = async () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    // Every 5 clicks, earn a point
    if (newClicks % 5 === 0) {
      const newScore = score + 10;
      setScore(newScore);
      await apiClient.games.updateScore('button-clicker', newScore);
    }

    // Every 10 clicks, earn a card
    if (newClicks % 10 === 0) {
      const newCards = cards + 1;
      setCards(newCards);
      await apiClient.games.updateCards('button-clicker', newCards);
    }
  };

  return (
    <GameLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Button Clicker Game
            </h2>
            <p className="text-gray-600 mb-8">
              Click the button as fast as you can! Earn points and cards.
            </p>

            <div className="mb-8 space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Total Clicks</p>
                <p className="text-4xl font-bold text-indigo-600">{clicks}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Score</p>
                  <p className="text-2xl font-bold text-green-600">{score}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Cards Earned</p>
                  <p className="text-2xl font-bold text-purple-600">{cards}</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleClick}
              className="w-64 h-64 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-2xl font-bold rounded-full shadow-2xl transform transition-all duration-150 active:scale-95 hover:scale-105"
            >
              CLICK ME!
            </button>

            <div className="mt-8 text-sm text-gray-500">
              <p>🎯 5 clicks = 10 points</p>
              <p>🎴 10 clicks = 1 card</p>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};


