import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminRoute: React.FC = () => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated && user?.role !== 'ADMIN') {
      setDenied(true);
    }
  }, [isLoading, isAuthenticated, user]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-screen h-screen bg-stone-950 text-stone-100">
        <div className="w-10 h-10 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-semibold text-stone-400 tracking-wider uppercase">Verifying Admin Credentials...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (denied) {
    return <AccessDeniedRedirect />;
  }

  return <Outlet />;
};

const AccessDeniedRedirect: React.FC = () => {
  const [countdown, setCountdown] = useState(3);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setRedirect(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (redirect) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen bg-stone-950 text-stone-100 px-4">
      <div className="bg-stone-900 border border-red-500/20 p-8 rounded-3xl max-w-md text-center shadow-2xl space-y-4">
        <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold border border-red-500/20">
          ⚠️
        </div>
        <h2 className="font-serif font-bold text-2xl text-white">Access Denied</h2>
        <p className="text-stone-400 text-xs leading-relaxed">
          You do not have the required administrator permissions to view this portal. Normal user accounts are restricted from accessing system configurations.
        </p>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">
          Redirecting to user dashboard in {countdown}s...
        </div>
      </div>
    </div>
  );
};

export default AdminRoute;
