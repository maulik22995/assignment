import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { StorageKeys } from '@constants/storageKeys';
import { storage } from '@utils/storage';

export interface User {
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  photo?: string;
  provider: 'otp' | 'google';
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw Error('useAuth must be used inside AuthProvider');
  return context;
};

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await storage.getData(StorageKeys.USER_TOKEN);
        const userData = await storage.getData(StorageKeys.USER_DATA);
        
        if (token && userData) {
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (userData: User, token: string) => {
    try {
      await storage.setData(StorageKeys.USER_TOKEN, token);
      await storage.setData(StorageKeys.USER_DATA, userData);
      setUser(userData);
      setIsAuthenticated(true);
      setError(null);
    } catch (err) {
      setError('Failed to save authentication data');
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await storage.deleteStorage(StorageKeys.USER_TOKEN);
      await storage.deleteStorage(StorageKeys.USER_DATA);
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    } catch (err) {
      setError('Failed to logout');
      throw err;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextType = useMemo(
    () => ({
      isAuthenticated,
      user,
      loading,
      error,
      login,
      logout,
      clearError,
    }),
    [isAuthenticated, user, loading, error, login, logout, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

