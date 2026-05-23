import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { getApiErrorMessage, setAuthToken } from '../api/axios-instance';
import { AUTH_TOKEN_STORAGE_KEY, AUTH_USER_STORAGE_KEY } from '../constants/auth.constant';
import { authService } from '../services/auth.service';
import type { AuthUser } from '../types/auth.types';
import { storage } from '../utils/local-storage';
import type { LoginFormValues, SignupFormValues } from '../validations/auth.validation';

interface AuthContextValue {
  authError: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (values: LoginFormValues) => Promise<void>;
  logout: () => void;
  signup: (values: SignupFormValues) => Promise<void>;
  user: AuthUser | null;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() =>
    storage.get<AuthUser | null>(AUTH_USER_STORAGE_KEY, null)
  );
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const persistSession = useCallback((token: string, nextUser: AuthUser) => {
    storage.set(AUTH_TOKEN_STORAGE_KEY, token);
    storage.set(AUTH_USER_STORAGE_KEY, nextUser);
    setAuthToken(token);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    storage.remove(AUTH_TOKEN_STORAGE_KEY);
    storage.remove(AUTH_USER_STORAGE_KEY);
    setAuthToken(undefined);
    setUser(null);
  }, []);

  useEffect(() => {
    const token = storage.get<string | null>(AUTH_TOKEN_STORAGE_KEY, null);

    if (!token) {
      setLoading(false);
      return;
    }

    setAuthToken(token);
    authService
      .me()
      .then((profile) => {
        storage.set(AUTH_USER_STORAGE_KEY, profile);
        setUser(profile);
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [logout]);

  const login = useCallback(
    async (values: LoginFormValues) => {
      setAuthError(null);

      try {
        const result = await authService.login(values);
        persistSession(result.token, result.user);
      } catch (error) {
        const message = getApiErrorMessage(error);
        setAuthError(message);
        throw error;
      }
    },
    [persistSession]
  );

  const signup = useCallback(
    async (values: SignupFormValues) => {
      setAuthError(null);

      try {
        const result = await authService.signup(values);
        persistSession(result.token, result.user);
      } catch (error) {
        const message = getApiErrorMessage(error);
        setAuthError(message);
        throw error;
      }
    },
    [persistSession]
  );

  const value = useMemo(
    () => ({
      authError,
      isAuthenticated: Boolean(user),
      loading,
      login,
      logout,
      signup,
      user
    }),
    [authError, loading, login, logout, signup, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

