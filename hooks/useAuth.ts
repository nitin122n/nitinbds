'use client';

import { useState, useEffect } from 'react';
import { User, signInWithPopup, signOut as firebaseSignOut, onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      
      // Check if Firebase is properly configured
      if (!auth || !googleProvider) {
        throw new Error('Firebase is not properly configured');
      }
      
      // Use Firebase Auth for Google sign-in
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      console.log('Google sign-in successful:', user);
      
      // Send user data to backend to create/update user in database
      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
        }),
      });
      
      const result_data = await response.json();
      
      if (response.ok && result_data.success) {
        // Store token and user data
        if (result_data.data.token) {
          localStorage.setItem('authToken', result_data.data.token);
        }
        if (result_data.data.user) {
          localStorage.setItem('userData', JSON.stringify(result_data.data.user));
        }
        toast.success('Google sign-in successful!');
        return result_data.data;
      } else {
        throw new Error(result_data.message || 'Failed to create user account');
      }
      
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      
      // If Firebase is not configured, show a helpful message
      if (error.message === 'Firebase is not properly configured') {
        toast.error('Google sign-in is not configured. Please use email/password login or contact support.');
      } else {
        toast.error(error.message || 'Failed to sign in with Google');
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      toast.success('Signed out successfully');
    } catch (error: any) {
      console.error('Sign-out error:', error);
      toast.error('Failed to sign out');
    }
  };

  return {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };
};
