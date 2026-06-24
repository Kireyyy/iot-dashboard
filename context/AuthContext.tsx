import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User
} from 'firebase/auth';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase.config';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    
    try {
      console.log('🔄 Setting up auth listener...');
      
      // Setup timeout to force load state after 3 seconds
      timeoutId = setTimeout(() => {
        if (loading) {
          console.warn('Auth initialization timeout, setting loading to false');
          setLoading(false);
        }
      }, 3000);

      unsubscribe = onAuthStateChanged(
        auth,
        (currentUser) => {
          if (timeoutId !== null) {
            clearTimeout(timeoutId);
          }
          console.log('Auth state changed:', currentUser?.email || 'No user');
          setUser(currentUser);
          setLoading(false);
          setError(null);
        },
        (authError) => {
          if (timeoutId !== null) {
            clearTimeout(timeoutId);
          }
          console.error('❌ Auth error:', authError);
          setError(authError.message);
          setLoading(false);
        }
      );
    } catch (err) {
      console.error('❌ Failed to setup auth listener:', err);
      setError('Failed to initialize auth');
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      console.log('🔐 Attempting login with:', email);
      await signInWithEmailAndPassword(auth, email, password);
      console.log('✅ Login successful');
    } catch (err: any) {
      const errorMessage = err?.message || 'Login failed';
      console.error('❌ Login error:', errorMessage);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      console.log('📝 Attempting signup with:', email);
      await createUserWithEmailAndPassword(auth, email, password);
      console.log('✅ Signup successful');
    } catch (err: any) {
      const errorMessage = err?.message || 'Signup failed';
      console.error('❌ Signup error:', errorMessage);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('🚪 Attempting logout');
      await signOut(auth);
      setUser(null);
      console.log('✅ Logout successful');
    } catch (err: any) {
      const errorMessage = err?.message || 'Logout failed';
      console.error('❌ Logout error:', errorMessage);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
        error,
      }}>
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
