import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch } from '@/constants/api';

type AuthUser = {
  id: string;
  email: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  user: '@myapp:user',
  users: '@myapp:users',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.user);
        if (raw) {
          setUser(JSON.parse(raw));
        }
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const authUser: AuthUser = { id: data.user.id, email: data.user.email };
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authUser));
    await AsyncStorage.setItem('@myapp:token', data.token);
    setUser(authUser);
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const data = await apiFetch('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const authUser: AuthUser = { id: data.user.id, email: data.user.email };
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authUser));
    await AsyncStorage.setItem('@myapp:token', data.token);
    setUser(authUser);
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.user);
    await AsyncStorage.removeItem('@myapp:token');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, signIn, signUp, signOut }),
    [user, isLoading, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


