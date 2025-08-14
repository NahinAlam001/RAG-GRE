
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
  googleSignIn: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for development without a live Firebase backend
const mockUser: User = {
  uid: 'mock-user-123',
  email: 'tutor.student@example.com',
  displayName: 'Alex Doe',
  photoURL: 'https://placehold.co/100x100',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Simulate checking for an existing session
    const session = localStorage.getItem('quantsage-session');
    if (session) {
      setUser(mockUser);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      const isAuthPage = pathname === '/login' || pathname === '/signup';
      if (!user && !isAuthPage) {
        router.push('/login');
      }
      if (user && isAuthPage) {
        router.push('/tutor');
      }
    }
  }, [user, loading, pathname, router]);


  const login = (email: string) => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('quantsage-session', 'true');
      setUser({ ...mockUser, email });
      setLoading(false);
      router.push('/tutor');
    }, 500);
  };

  const signup = (email: string, name: string) => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('quantsage-session', 'true');
      setUser({ ...mockUser, email, displayName: name });
      setLoading(false);
      router.push('/tutor');
    }, 500);
  };
  
  const googleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('quantsage-session', 'true');
      setUser(mockUser);
      setLoading(false);
      router.push('/tutor');
    }, 500);
  }

  const logout = () => {
    localStorage.removeItem('quantsage-session');
    setUser(null);
    router.push('/login');
  };

  const value = { user, loading, login, signup, logout, googleSignIn };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
