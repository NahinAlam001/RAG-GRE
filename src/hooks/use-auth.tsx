
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  onAuthStateChanged,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleAuthProvider } from '@/lib/firebase';
import type { AppUser } from '@/lib/types';


interface AuthContextType {
  user: User | null;
  appUser: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  googleSignIn: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
            setAppUser(userDoc.data() as AppUser);
        } else {
            // This case can happen if user logs in with a method
            // but their user document wasn't created, for e.g. if they
            // signed up with email/password previously.
            const newUser: AppUser = {
                uid: user.uid,
                email: user.email!,
                displayName: user.displayName || 'New User',
                photoURL: user.photoURL || `https://placehold.co/100x100?text=${(user.displayName || 'U').charAt(0)}`
            };
            await setDoc(doc(db, "users", user.uid), newUser);
            setAppUser(newUser);
        }
      } else {
        setUser(null);
        setAppUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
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

  const login = async (email: string,password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/tutor');
    } catch (error) {
      console.error("Error signing in:", error);
      // You might want to show a toast message here
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser: AppUser = {
        uid: userCredential.user.uid,
        email: email,
        displayName: name,
        photoURL: `https://placehold.co/100x100?text=${name.charAt(0)}`
      };
      await setDoc(doc(db, "users", userCredential.user.uid), newUser);
      setAppUser(newUser);
      router.push('/tutor');
    } catch (error) {
      console.error("Error signing up:", error);
      // You might want to show a toast message here
    } finally {
      setLoading(false);
    }
  };
  
  const googleSignIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      const user = result.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        const newUser: AppUser = {
            uid: user.uid,
            email: user.email!,
            displayName: user.displayName || 'New User',
            photoURL: user.photoURL || `https://placehold.co/100x100?text=${(user.displayName || 'U').charAt(0)}`
        };
        await setDoc(doc(db, "users", user.uid), newUser);
        setAppUser(newUser);
      }
      router.push('/tutor');
    } catch (error) {
      console.error("Error with Google sign-in:", error);
      // You might want to show a toast message here
    } finally {
        setLoading(false);
    }
  }

  const logout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const value = { user, appUser, loading, login, signup, logout, googleSignIn };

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
