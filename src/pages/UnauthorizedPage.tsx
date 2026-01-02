import React from 'react';
import { useNavigate } from 'react-router-dom';

export const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100">
      <div className="text-center px-4">
        <div className="text-8xl mb-4">🔒</div>
        <h1 className="text-4xl font-bold text-red-600 mb-2">Unauthorized</h1>
        <h2 className="text-xl text-gray-700 mb-4">
          You don't have permission to access this page
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Please make sure you're logged in with the correct credentials.
        </p>
        <button
          onClick={() => navigate('/hub')}
          className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        >
          Go to Games Hub
        </button>
      </div>
    </div>
  );
};


