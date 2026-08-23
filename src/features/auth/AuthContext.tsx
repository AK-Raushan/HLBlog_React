import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './hooks';

type AuthContextType = {
  data: any;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data, isLoading, isError, refetch } = useAuth();
  const [storedData, setStoredData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('authData');
    if (stored) {
      setStoredData(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (data) {
      localStorage.setItem('authData', JSON.stringify(data));
      setStoredData(data);
    }
  }, [data]);

  const contextValue = {
    data: storedData || data,
    isLoading,
    isError,
    refetch,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};