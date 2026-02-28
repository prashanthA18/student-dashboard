import { useState, useEffect, useCallback } from 'react';

const API = 'http://localhost:5000/api';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user has valid session on app load
  const verifySession = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    const token = localStorage.getItem('focusgrid_token');
    
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API}/auth/me`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        // Token is invalid or expired, clear it
        localStorage.removeItem('focusgrid_token');
        setUser(null);
      }
    } catch (err) {
      console.error('Session verification failed:', err);
      setError('Session verification failed');
      // Keep token in case it's a network error
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Verify session on component mount
  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const login = useCallback(async (loginData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await loginData.isSignup
        ? await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: loginData.username, name: loginData.name })
          })
        : await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: loginData.username })
          });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem('focusgrid_token', data.token);
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        setError(data.error || 'Authentication failed');
        return { success: false, error: data.error };
      }
    } catch (err) {
      const errorMsg = 'Network error. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('focusgrid_token');
    setUser(null);
    setError(null);
  }, []);

  return {
    user,
    isLoading,
    error,
    login,
    logout,
    verifySession
  };
}
