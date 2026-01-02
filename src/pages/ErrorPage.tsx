import React from 'react';
import { useNavigate, useRouteError } from 'react-router-dom';

export const ErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const error = useRouteError() as Error;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="text-center px-4 max-w-lg">
        <div className="text-8xl mb-4">⚠️</div>
        <h1 className="text-4xl font-bold text-purple-600 mb-2">Oops!</h1>
        <h2 className="text-xl text-gray-700 mb-4">
          Something went wrong
        </h2>
        <p className="text-gray-600 mb-2">
          We encountered an unexpected error. Please try again.
        </p>
        {error && (
          <p className="text-sm text-gray-500 mb-8 font-mono bg-gray-100 p-3 rounded">
            {error.message || 'Unknown error'}
          </p>
        )}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Reload Page
          </button>
          <button
            onClick={() => navigate('/hub')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            Go to Games Hub
          </button>
        </div>
      </div>
    </div>
  );
};


