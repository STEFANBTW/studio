"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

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
  const [role, setRole] = useState<UserRole>('admin_boss');
  const [division, setDivision] = useState<DivisionId>('global');

  const canExecute = (sensitivity: 'low' | 'high') => {
    // Boss can execute anything
    if (role === 'admin_boss') return true;
    
    // HOD can execute division tasks, but high sensitivity requires Boss approval in a real flow
    // For this prototype, HOD has full control within division, Staff is gated
    if (role === 'admin_head') return true; 
    
    // Staff can only execute low sensitivity tasks
    if (role === 'admin_staff') return sensitivity === 'low';
    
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
