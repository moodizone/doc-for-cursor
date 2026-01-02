import React, { useState, useEffect } from 'react';
import { GameLayout } from '@/components/layout/GameLayout';
import { apiClient } from '@/lib/api/client';

const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

export const ColorMatchGame: React.FC = () => {
  const [targetColor, setTargetColor] = useState('');
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    generateNewColor();
  }, []);

  const generateNewColor = () => {
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setTargetColor(randomColor);
  };

  const handleColorClick = async (color: string) => {
    if (color === targetColor) {
      const newScore = score + 15;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      await apiClient.games.updateScore('color-match', newScore);

      if (newStreak % 5 === 0) {
        const newCards = cards + 1;
        setCards(newCards);
        await apiClient.games.updateCards('color-match', newCards);
      }
    } else {
      setStreak(0);
    }
    generateNewColor();
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      red: 'bg-red-500 hover:bg-red-600',
      blue: 'bg-blue-500 hover:bg-blue-600',
      green: 'bg-green-500 hover:bg-green-600',
      yellow: 'bg-yellow-500 hover:bg-yellow-600',
      purple: 'bg-purple-500 hover:bg-purple-600',
      orange: 'bg-orange-500 hover:bg-orange-600',
    };
    return colorMap[color] || '';
  };

  return (
    <GameLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Color Match Game
            </h2>
            <p className="text-gray-600 mb-8">
              Click the color that matches the target!
            </p>

            <div className="mb-8">
              <div className="bg-gray-100 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Target Color:</p>
                <p className="text-4xl font-bold capitalize" style={{ color: targetColor }}>
                  {targetColor}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Score</p>
                  <p className="text-xl font-bold text-blue-600">{score}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Streak</p>
                  <p className="text-xl font-bold text-green-600">{streak}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Cards</p>
                  <p className="text-xl font-bold text-purple-600">{cards}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorClick(color)}
                  className={`h-24 rounded-xl text-white font-bold shadow-lg transform transition-all duration-150 active:scale-95 ${getColorClass(color)}`}
                >
                  {color.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="mt-8 text-sm text-gray-500">
              <p>🎯 Correct match = 15 points</p>
              <p>🔥 5 streak = 1 card</p>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};

