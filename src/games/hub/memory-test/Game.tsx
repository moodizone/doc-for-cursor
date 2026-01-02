import React, { useState } from 'react';
import { GameLayout } from '@/components/layout/GameLayout';
import { apiClient } from '@/lib/api/client';

export const MemoryTestGame: React.FC = () => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState(0);

  const startGame = () => {
    const newSequence = Array.from({ length: level + 2 }, () => 
      Math.floor(Math.random() * 9)
    );
    setSequence(newSequence);
    setUserSequence([]);
    setIsPlaying(true);
  };

  const handleNumberClick = async (num: number) => {
    if (!isPlaying) return;

    const newUserSequence = [...userSequence, num];
    setUserSequence(newUserSequence);

    // Check if correct so far
    if (sequence[newUserSequence.length - 1] !== num) {
      // Wrong! Reset
      setIsPlaying(false);
      setLevel(1);
      alert('Wrong! Try again!');
      return;
    }

    // Check if sequence complete
    if (newUserSequence.length === sequence.length) {
      const newScore = score + level * 20;
      const newLevel = level + 1;
      setScore(newScore);
      setLevel(newLevel);
      setIsPlaying(false);
      await apiClient.games.updateScore('memory-test', newScore);

      if (newLevel % 3 === 0) {
        const newCards = cards + 1;
        setCards(newCards);
        await apiClient.games.updateCards('memory-test', newCards);
      }

      alert('Correct! Level up!');
    }
  };

  return (
    <GameLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Memory Test Game
            </h2>
            <p className="text-gray-600 mb-8">
              Memorize the sequence and click the numbers in order!
            </p>

            <div className="mb-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Score</p>
                  <p className="text-xl font-bold text-blue-600">{score}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Level</p>
                  <p className="text-xl font-bold text-green-600">{level}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Cards</p>
                  <p className="text-xl font-bold text-purple-600">{cards}</p>
                </div>
              </div>

              {sequence.length > 0 && (
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-600 mb-2">Sequence to Memorize:</p>
                  <p className="text-3xl font-bold text-indigo-600">
                    {sequence.join(' - ')}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Your progress: {userSequence.join(' - ') || 'Start clicking...'}
                  </p>
                </div>
              )}
            </div>

            {!isPlaying ? (
              <button
                onClick={startGame}
                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xl font-bold rounded-xl shadow-lg transform transition-all duration-150 active:scale-95"
              >
                {sequence.length === 0 ? 'Start Game' : 'Next Level'}
              </button>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleNumberClick(num)}
                    className="h-20 bg-gradient-to-br from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 text-white text-2xl font-bold rounded-xl shadow-lg transform transition-all duration-150 active:scale-95"
                  >
                    {num}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8 text-sm text-gray-500">
              <p>🎯 Complete sequence = Level × 20 points</p>
              <p>🎴 Every 3 levels = 1 card</p>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
};

