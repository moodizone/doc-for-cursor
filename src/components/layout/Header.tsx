import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/hooks/useAuth';
import { ArrowLeft, X, Trophy, CreditCard } from 'lucide-react';

interface HeaderProps {
  showBackButton?: boolean;
  showExitButton?: boolean;
  showUserCards?: boolean;
  showScore?: boolean;
  onBack?: () => void;
  onExit?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  showBackButton = true,
  showExitButton = true,
  showUserCards = true,
  showScore = true,
  onBack,
  onExit,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleExit = () => {
    if (onExit) {
      onExit();
    } else {
      navigate('/hub');
    }
  };

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left section */}
          <div className="flex items-center gap-3">
            {showBackButton && (
              <button
                onClick={handleBack}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h1 className="text-xl font-bold">Winka Games</h1>
          </div>

          {/* Center section - User info */}
          {user && (
            <div className="flex items-center gap-6">
              {showScore && (
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                  <Trophy className="w-5 h-5" />
                  <span className="font-semibold">{user.score}</span>
                </div>
              )}
              {showUserCards && (
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                  <CreditCard className="w-5 h-5" />
                  <span className="font-semibold">{user.cards}</span>
                </div>
              )}
            </div>
          )}

          {/* Right section */}
          <div className="flex items-center gap-3">
            {user && (
              <div className="text-sm">
                <span className="opacity-90">Welcome, </span>
                <span className="font-semibold">{user.username}</span>
              </div>
            )}
            {showExitButton && (
              <button
                onClick={handleExit}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Exit to hub"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


