'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'admin_boss' | 'admin_head' | 'admin_staff';
export type DivisionId = 'bakery' | 'dining' | 'games' | 'lounge' | 'market' | 'water' | 'global';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  division: DivisionId;
  avatar: string;
}

export interface ApprovalRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  targetRoleId: 'admin_head' | 'admin_boss';
  division: DivisionId;
  actionLabel: string;
  description: string;
  status: 'pending' | 'approved' | 'declined';
  timestamp: string;
  declineReason?: string;
  oldValue?: string;
  newValue?: string;
}

interface RoleContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  requests: ApprovalRequest[];
  createRequest: (request: Omit<ApprovalRequest, 'id' | 'timestamp' | 'status'>) => void;
  updateRequestStatus: (id: string, status: 'approved' | 'declined', reason?: string) => void;
  activeDivisionView: DivisionId;
  setActiveDivisionView: (division: DivisionId) => void;
  canExecuteLocally: (sensitivity: 'low' | 'high') => boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

// Test Personas
export const MOCK_PERSONAS: UserProfile[] = [
  { id: 'BOSS-001', name: 'Aliko Dangote', email: 'ceo@orient.com', role: 'admin_boss', division: 'global', avatar: 'AD' },
  { id: 'HOD-B-001', name: 'Chef Tunde', email: 'bakery.head@orient.com', role: 'admin_head', division: 'bakery', avatar: 'CT' },
  { id: 'STAFF-B-001', name: 'Ahmed Lawal', email: 'bakery.staff@orient.com', role: 'admin_staff', division: 'bakery', avatar: 'AL' },
  { id: 'HOD-D-001', name: 'Sade Adu', email: 'dining.head@orient.com', role: 'admin_head', division: 'dining', avatar: 'SA' },
  { id: 'STAFF-D-001', name: 'Michael Obi', email: 'dining.staff@orient.com', role: 'admin_staff', division: 'dining', avatar: 'MO' },
];

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeDivisionView, setActiveDivisionView] = useState<DivisionId>('global');
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: 'REQ-1',
      requesterId: 'STAFF-B-001',
      requesterName: 'Ahmed Lawal',
      targetRoleId: 'admin_head',
      division: 'bakery',
      actionLabel: 'Price Update: Sourdough',
      description: 'Increasing price due to wheat shortage',
      oldValue: '₦3,500',
      newValue: '₦4,200',
      status: 'pending',
      timestamp: new Date().toISOString()
    }
  ]);

  // Sync active view when user changes
  useEffect(() => {
    if (currentUser) {
      setActiveDivisionView(currentUser.division);
    }
  }, [currentUser]);

  const createRequest = (req: Omit<ApprovalRequest, 'id' | 'timestamp' | 'status'>) => {
    const newRequest: ApprovalRequest = {
      ...req,
      id: `REQ-${Math.floor(Math.random() * 10000)}`,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  const updateRequestStatus = (id: string, status: 'approved' | 'declined', reason?: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status, declineReason: reason } : r
    ));
  };

  const canExecuteLocally = (sensitivity: 'low' | 'high') => {
    if (!currentUser) return false;
    if (currentUser.role === 'admin_boss') return true;
    if (currentUser.role === 'admin_head') return sensitivity === 'low';
    return false;
  };

  return (
    <RoleContext.Provider value={{ 
      currentUser, 
      setCurrentUser, 
      requests, 
      createRequest, 
      updateRequestStatus,
      activeDivisionView,
      setActiveDivisionView,
      canExecuteLocally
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
