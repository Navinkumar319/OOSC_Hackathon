import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  preferredLanguage: string;
  communityType?: 'FARMER' | 'FISHERMAN' | 'ARTISAN' | 'STREET_VENDOR' | 'RURAL_STUDENT' | 'PERSON_WITH_DISABILITY' | 'CITIZEN' | 'CLIMATE_AFFECTED';
  location?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: String) => Promise<User>;
  signup: (userData: any) => Promise<User>;
  logout: () => void;
  updateUserContext: (updates: Partial<User>) => void;
  networkStatus: 'ONLINE' | 'LIMITED';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [networkStatus, setNetworkStatus] = useState<'ONLINE' | 'LIMITED'>('ONLINE');

  useEffect(() => {
    // Monitor offline/online status (PWA low-connectivity simulation)
    const handleOnline = () => setNetworkStatus('ONLINE');
    const handleOffline = () => setNetworkStatus('LIMITED');
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial check
    if (!navigator.onLine) setNetworkStatus('LIMITED');

    // Fetch user profile on mount if token exists
    const loadProfile = async () => {
      const token = localStorage.getItem('nova_token');
      if (token) {
        try {
          const res = await api.get('/api/auth/profile');
          setUser(res.data);
        } catch (e) {
          // Token expired or invalid
          localStorage.removeItem('nova_token');
        }
      }
      setIsLoading(false);
    };

    loadProfile();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const login = async (email: string, password: String): Promise<User> => {
    setIsLoading(true);
    try {
      const res = await api.post('/api/auth/login', { email, password });
      const { token, ...userData } = res.data;
      localStorage.setItem('nova_token', token);
      setUser(userData);
      return userData;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: any): Promise<User> => {
    setIsLoading(true);
    try {
      const res = await api.post('/api/auth/signup', userData);
      const { token, ...data } = res.data;
      localStorage.setItem('nova_token', token);
      setUser(data);
      return data;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('nova_token');
    setUser(null);
  };

  const updateUserContext = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      signup,
      logout,
      updateUserContext,
      networkStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
