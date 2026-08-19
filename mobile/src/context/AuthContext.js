import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getToken, setToken } from '../api/client';
import * as authApi from '../api/auth';
import { apiFetch } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app start, check if we already have a saved token and, if so, restore
  // the session by fetching the current profile.
  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        if (token) {
          const { user } = await apiFetch('/users/me');
          setUser(user);
        }
      } catch (e) {
        // Token invalid/expired — clear it and fall through to logged-out state.
        await setToken(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signup = useCallback(async (fields) => {
    const { token, user } = await authApi.signup(fields);
    await setToken(token);
    setUser(user);
  }, []);

  const login = useCallback(async (fields) => {
    const { token, user } = await authApi.login(fields);
    await setToken(token);
    setUser(user);
  }, []);

  const logout = useCallback(async () => {
    await setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const { user } = await apiFetch('/users/me');
    setUser(user);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
