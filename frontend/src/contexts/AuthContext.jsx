import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check and restore existing session on initial load or refresh via secure HttpOnly cookie verification
  useEffect(() => {
    let isMounted = true;

    const verifyActiveSession = async () => {
      try {
        // Clear any insecure legacy tokens from localStorage
        try {
          localStorage.removeItem('fit_health_token');
          localStorage.removeItem('token');
          localStorage.removeItem('jwt');
        } catch (_) {}

        // Call server session verification endpoint with credentials (cookie transmitted automatically)
        const res = await api.verifySession();
        if (isMounted) {
          if (res?.success && res?.user) {
            setUser(res.user);
          } else {
            setUser(null);
          }
        }
      } catch (err) {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    verifyActiveSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (identifier, password, role = 'member') => {
    const res = await api.login(identifier, password, role);
    if (res.success && res.user) {
      setUser(res.user);
      return res;
    }
    throw new Error(res.message || 'Login failed');
  };

  const loginWithOTP = async (identifier, otp, role = 'member') => {
    const res = await api.loginWithOTP(identifier, otp, role);
    if (res.success && res.user) {
      setUser(res.user);
      return res;
    }
    throw new Error(res.message || 'OTP Login failed');
  };

  const register = async (userData) => {
    const res = await api.register(userData);
    if (res.success && res.user) {
      setUser(res.user);
      return res;
    }
    throw new Error(res.message || 'Registration failed');
  };

  const registerAdmin = async (adminData) => {
    const res = await api.registerAdmin(adminData);
    if (res.success && res.user) {
      setUser(res.user);
      return res;
    }
    throw new Error(res.message || 'Admin registration failed');
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (e) {
      // Backend handles session invalidation & cookie destruction
    } finally {
      setUser(null);
    }
  };

  const updateUserProfile = async (updates) => {
    const res = await api.updateProfile(updates);
    if (res.success && res.user) {
      setUser(res.user);
      return res.user;
    }
    throw new Error(res.message || 'Profile update failed');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAuthenticated: !!user,
      login,
      loginWithOTP,
      register,
      registerAdmin,
      logout,
      updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
