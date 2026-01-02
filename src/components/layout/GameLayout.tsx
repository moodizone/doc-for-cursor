import React, { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface GameLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
  showBackButton?: boolean;
  showExitButton?: boolean;
  showUserCards?: boolean;
  showScore?: boolean;
  onBack?: () => void;
  onExit?: () => void;
}

export const GameLayout: React.FC<GameLayoutProps> = ({
  children,
  showHeader = true,
  showFooter = true,
  showBackButton = true,
  showExitButton = true,
  showUserCards = true,
  showScore = true,
  onBack,
  onExit,
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && (
        <Header
          showBackButton={showBackButton}
          showExitButton={showExitButton}
          showUserCards={showUserCards}
          showScore={showScore}
          onBack={onBack}
          onExit={onExit}
        />
      )}
      <main className="flex-1">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};


