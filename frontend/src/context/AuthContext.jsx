import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser, getCurrentUserProfile } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('task_manager_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('task_manager_token') || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
        try {
          const profile = await getCurrentUserProfile();
          setUser(profile);
          localStorage.setItem('task_manager_user', JSON.stringify(profile));
        } catch (err) {
          console.error('Failed to verify user profile token', err);
          logout();
        }
      }
      setLoading(false);
    };
    verifyUser();
  }, [token]);

  const login = async (email, password) => {
    setError(null);
    try {
      const data = await loginUser({ email, password });
      setToken(data.token);
      setUser({ _id: data._id, name: data.name, email: data.email });
      localStorage.setItem('task_manager_token', data.token);
      localStorage.setItem('task_manager_user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed. Please check credentials.';
      setError(message);
      throw new Error(message);
    }
  };

  const register = async (name, email, password) => {
    setError(null);
    try {
      const data = await registerUser({ name, email, password });
      setToken(data.token);
      setUser({ _id: data._id, name: data.name, email: data.email });
      localStorage.setItem('task_manager_token', data.token);
      localStorage.setItem('task_manager_user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(message);
      throw new Error(message);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('task_manager_token');
    localStorage.removeItem('task_manager_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        error,
        setError,
        login,
        register,
        logout
      }}
    >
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
