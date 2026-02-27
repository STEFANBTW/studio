
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'admin_boss' | 'admin_head' | 'admin_staff';
export type DivisionId = 'bakery' | 'dining' | 'games' | 'lounge' | 'market' | 'water' | 'global';

interface RoleContextType {
  role: UserRole;
  division: DivisionId;
  setRole: (role: UserRole) => void;
  setDivision: (division: DivisionId) => void;
  canExecute: (sensitivity: 'low' | 'high') => boolean;
  getRoleTitle: () => string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  // Requirement: Default to Staff level on load
  const [role, setRole] = useState<UserRole>('admin_staff');
  const [division, setDivision] = useState<DivisionId>('bakery');

  // Logic to determine if a user can execute an action or must request approval
  const canExecute = (sensitivity: 'low' | 'high') => {
    if (role === 'admin_boss') return true;
    if (role === 'admin_head') return sensitivity === 'low';
    return false; 
  };

  const getRoleTitle = () => {
    switch (role) {
      case 'admin_boss': return 'CEO / General Manager';
      case 'admin_head': return `Head of ${division.charAt(0).toUpperCase() + division.slice(1)}`;
      case 'admin_staff': return `${division.charAt(0).toUpperCase() + division.slice(1)} Staff`;
      default: return 'User';
    }
  };

  // Requirement: If role changes from Boss to others, ensure division isn't 'global'
  useEffect(() => {
    if (role !== 'admin_boss' && division === 'global') {
      setDivision('bakery');
    }
  }, [role, division]);

  return (
    <RoleContext.Provider value={{ role, division, setRole, setDivision, canExecute, getRoleTitle }}>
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
