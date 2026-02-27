
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth, useFirestore } from '@/firebase/provider';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';

export type UserRole = 'admin_boss' | 'admin_head' | 'admin_staff';
export type DivisionId = 'bakery' | 'dining' | 'games' | 'lounge' | 'market' | 'water' | 'global';

interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  division: DivisionId;
  status: 'active' | 'pending' | 'rejected';
}

interface RoleContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  role: UserRole;
  division: DivisionId;
  canExecute: (sensitivity: 'low' | 'high') => boolean;
  getRoleTitle: () => string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const firestore = useFirestore();
  
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth || !firestore) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      setUser(authUser);
      if (authUser) {
        try {
          const docRef = doc(firestore, 'users', authUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            console.warn("Auth user found but Firestore profile missing. Redirecting/handling as pending.");
            setProfile(null);
          }
        } catch (e) {
          console.error("Critical: Error fetching user profile:", e);
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  const role = profile?.role || 'admin_staff';
  const division = profile?.division || 'bakery';

  const canExecute = (sensitivity: 'low' | 'high') => {
    if (role === 'admin_boss') return true;
    if (role === 'admin_head') return sensitivity === 'low';
    return false;
  };

  const getRoleTitle = () => {
    if (!profile) return 'Guest / Unverified';
    switch (role) {
      case 'admin_boss': return 'CEO / General Manager';
      case 'admin_head': return `Head of ${division.charAt(0).toUpperCase() + division.slice(1)}`;
      case 'admin_staff': return `${division.charAt(0).toUpperCase() + division.slice(1)} Staff`;
      default: return 'User';
    }
  };

  return (
    <RoleContext.Provider value={{ 
      user, 
      profile, 
      loading, 
      role, 
      division, 
      canExecute, 
      getRoleTitle 
    }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRoles() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRoles must be used within a RoleProvider');
  }
  return context;
}
