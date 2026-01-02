import React, { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/hooks/useAuth';
import { LayoutDashboard, LogOut, Home } from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/hub');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LayoutDashboard className="w-6 h-6 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
              {location.pathname !== '/admin' && (
                <button
                  onClick={() => navigate('/admin')}
                  className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  <Home className="w-4 h-4" />
                  Back to Dashboard
                </button>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                <span className="font-semibold">{user?.username}</span>
                <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs">
                  Admin
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumbs */}
      {location.pathname !== '/admin' && (
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="container mx-auto px-4">
            <nav className="text-sm text-gray-600">
              <span className="hover:text-indigo-600 cursor-pointer" onClick={() => navigate('/admin')}>
                Dashboard
              </span>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-medium">
                {location.pathname.split('/').pop()?.replace(/-/g, ' ')}
              </span>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Admin Footer */}
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          Winka Games Admin Panel © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
};


