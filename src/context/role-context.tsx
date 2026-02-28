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

// 14 Personas: 2 Bosses, 6 HODs, 6 Staff
export const MOCK_PERSONAS: UserProfile[] = [
  // Bosses
  { id: 'BOSS-001', name: 'Aliko Dangote', email: 'boss1@orient.com', role: 'admin_boss', division: 'global', avatar: 'AD' },
  { id: 'BOSS-002', name: 'Tony Elumelu', email: 'boss2@orient.com', role: 'admin_boss', division: 'global', avatar: 'TE' },
  
  // HODs
  { id: 'HOD-B', name: 'Chef Tunde', email: 'hod.bakery@orient.com', role: 'admin_head', division: 'bakery', avatar: 'CT' },
  { id: 'HOD-D', name: 'Sade Adu', email: 'hod.dining@orient.com', role: 'admin_head', division: 'dining', avatar: 'SA' },
  { id: 'HOD-G', name: 'Obi Okoro', email: 'hod.games@orient.com', role: 'admin_head', division: 'games', avatar: 'OO' },
  { id: 'HOD-L', name: 'Femi Kuti', email: 'hod.lounge@orient.com', role: 'admin_head', division: 'lounge', avatar: 'FK' },
  { id: 'HOD-M', name: 'Ngozi Iweala', email: 'hod.market@orient.com', role: 'admin_head', division: 'market', avatar: 'NI' },
  { id: 'HOD-W', name: 'Amina Mohammed', email: 'hod.water@orient.com', role: 'admin_head', division: 'water', avatar: 'AM' },

  // Staff
  { id: 'STAFF-B', name: 'Ahmed Lawal', email: 'staff.bakery@orient.com', role: 'admin_staff', division: 'bakery', avatar: 'AL' },
  { id: 'STAFF-D', name: 'Michael Obi', email: 'staff.dining@orient.com', role: 'admin_staff', division: 'dining', avatar: 'MO' },
  { id: 'STAFF-G', name: 'Liam O\'Connor', email: 'staff.games@orient.com', role: 'admin_staff', division: 'games', avatar: 'LO' },
  { id: 'STAFF-L', name: 'Elena Rossi', email: 'staff.lounge@orient.com', role: 'admin_staff', division: 'lounge', avatar: 'ER' },
  { id: 'STAFF-M', name: 'Sarah Jenkins', email: 'staff.market@orient.com', role: 'admin_staff', division: 'market', avatar: 'SJ' },
  { id: 'STAFF-W', name: 'David K.', email: 'staff.water@orient.com', role: 'admin_staff', division: 'water', avatar: 'DK' },
];

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeDivisionView, setActiveDivisionView] = useState<DivisionId>('global');
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: 'REQ-INIT',
      requesterId: 'STAFF-B',
      requesterName: 'Ahmed Lawal',
      targetRoleId: 'admin_head',
      division: 'bakery',
      actionLabel: 'Sourdough Price Adjustment',
      description: 'Increasing price due to wheat shortage',
      oldValue: '₦3,500',
      newValue: '₦4,200',
      status: 'pending',
      timestamp: new Date().toISOString()
    }
  ]);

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
