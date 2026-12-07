import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, getToken, setToken, clearToken } from '../api/client';

const AuthContext = createContext(null);

export function getRoleHome(role) {
  switch (role) {
    case 'HR':
      return '/hr';
    case 'Manager':
      return '/manager';
    case 'Employee':
    default:
      return '/employee';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(() => getToken());
  const [loading, setLoading] = useState(() => Boolean(getToken()));

  const refreshMe = useCallback(async () => {
    const activeToken = getToken();
    if (!activeToken) {
      setUser(null);
      setTokenState(null);
      setLoading(false);
      return null;
    }
    try {
      const data = await api.get('/auth/me');
      const nextUser = data?.user || data;
      setUser(nextUser);
      setTokenState(activeToken);
      return nextUser;
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearToken();
        setTokenState(null);
        setUser(null);
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const login = useCallback(async (email, password) => {
    const data = await api.post('/auth/login', { email, password });
    const nextToken = data?.token;
    const nextUser = data?.user;
    if (nextToken) {
      setToken(nextToken);
      setTokenState(nextToken);
    }
    if (nextUser) {
      setUser(nextUser);
    }
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await api.post('/auth/register', payload);
    const nextToken = data?.token;
    const nextUser = data?.user;
    if (nextToken) {
      setToken(nextToken);
      setTokenState(nextToken);
    }
    if (nextUser) {
      setUser(nextUser);
    }
    return data;
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        refreshMe,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
