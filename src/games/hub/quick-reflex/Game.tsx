import React, { useState, useEffect } from 'react';
import { GameLayout } from '@/components/layout/GameLayout';
import { apiClient } from '@/lib/api/client';

export const QuickReflexGame: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [showTarget, setShowTarget] = useState(false);
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState(0);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setShowTarget(true);
        setPosition({
          x: Math.random() * 80 + 10,
          y: Math.random() * 60 + 10,
        });

        setTimeout(() => {
          setShowTarget(false);
          setMisses(prev => prev + 1);
        }, 1500);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isActive]);

  const handleTargetClick = async () => {
    if (!showTarget) return;

    setShowTarget(false);
    const newHits = hits + 1;
    const newScore = score + 25;
    setHits(newHits);
    setScore(newScore);
    await apiClient.games.updateScore('quick-reflex', newScore);

    if (newHits % 5 === 0) {
      const newCards = cards + 1;
      setCards(newCards);
      await apiClient.games.updateCards('quick-reflex', newCards);
    }
  };

  const startGame = () => {
    setIsActive(true);
    setScore(0);
    setHits(0);
    setMisses(0);
  };

  const stopGame = () => {
    setIsActive(false);
    setShowTarget(false);
  };

  const accuracy = hits + misses > 0 ? Math.round((hits / (hits + misses)) * 100) : 0;

  return (
    <GameLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Quick Reflex Game
              </h2>
              <p className="text-gray-600">
                Click the target as quickly as you can!
              </p>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600">Score</p>
                <p className="text-xl font-bold text-blue-600">{score}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600">Hits</p>
                <p className="text-xl font-bold text-green-600">{hits}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600">Misses</p>
                <p className="text-xl font-bold text-red-600">{misses}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600">Cards</p>
                <p className="text-xl font-bold text-purple-600">{cards}</p>
              </div>
            </div>

            {isActive ? (
              <>
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-96 mb-4 overflow-hidden">
                  {showTarget && (
                    <button
                      onClick={handleTargetClick}
                      className="absolute w-16 h-16 bg-red-500 hover:bg-red-600 rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-100"
                      style={{ left: `${position.x}%`, top: `${position.y}%` }}
                    >
                      <span className="text-2xl">🎯</span>
                    </button>
                  )}
                </div>
                <div className="text-center">
                  <p className="text-lg mb-4">
                    Accuracy: <span className="font-bold text-indigo-600">{accuracy}%</span>
                  </p>
                  <button
                    onClick={stopGame}
                    className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-lg transition-colors"
                  >
                    Stop Game
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <button
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xl font-bold rounded-xl shadow-lg transform transition-all duration-150 active:scale-95"
                >
                  Start Game
                </button>
                <div className="mt-8 text-sm text-gray-500">
                  <p>🎯 Hit target = 25 points</p>
                  <p>🎴 5 hits = 1 card</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </GameLayout>
  );
};


