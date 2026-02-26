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
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('admin_boss');
  const [division, setDivision] = useState<DivisionId>('global');

  const canExecute = (sensitivity: 'low' | 'high') => {
    if (role === 'admin_boss') return true;
    if (role === 'admin_head') return true; // HOD can execute high division tasks but might need boss for capital
    if (role === 'admin_staff') return sensitivity === 'low';
    return false;
  };

  return (
    <RoleContext.Provider value={{ role, division, setRole, setDivision, canExecute }}>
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