import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(() => {
    // If we already have cached user, don't block the UI with loading screen
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    return Boolean(storedToken && !storedUser);
  });

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      setLoading(false);
      setUser(null);
      return;
    }

    // Validate profile in background with 4-second timeout limit
    api
      .get('/auth/profile', { timeout: 4000 })
      .then((response) => {
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: newToken, user: loggedInUser } = response.data;

      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      setToken(newToken);
      setUser(loggedInUser);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please check your credentials.';
      throw new Error(msg);
    }
  };

  const register = async (name, email, password, role = 'Team Member') => {
    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      const { token: newToken, user: registeredUser } = response.data;

      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(registeredUser));
      setToken(newToken);
      setUser(registeredUser);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed. Please try again.';
      throw new Error(msg);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
