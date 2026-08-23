import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileNavigation from './MobileNavigation';

const AppLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-screen h-screen bg-stone-50">
        <div className="w-10 h-10 border-4 border-stone-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-semibold text-stone-500 tracking-wider uppercase">Loading NOVA...</p>
      </div>
    );
  }

  // Redirect to Login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Side navigation - hidden on mobile */}
      <Sidebar />

      {/* Main Container */}
      <div className="md:pl-64 flex flex-col min-h-screen">
        {/* Top bar header */}
        <TopBar />

        {/* Content Page views */}
        <main className="flex-1 pt-16 pb-20 md:pb-6 px-4 md:px-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Bottom navigation - hidden on desktop */}
      <MobileNavigation />
    </div>
  );
};

export default AppLayout;
