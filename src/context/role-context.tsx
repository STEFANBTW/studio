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
  payload?: any;
}

// Complex Mock Data Interfaces
export interface MenuItem {
  id: string;
  name: string;
  category: 'Traditional' | 'Continental' | 'Dessert' | 'Drinks';
  price: number;
  description: string;
  ingredients: string[];
  isAvailable: boolean;
  isChefSpecial: boolean;
  imageUrl: string;
  status: 'live' | 'staged';
}

export interface WineItem {
  id: string;
  name: string;
  year: number;
  region: string;
  notes: string;
  priceGlass: number;
  priceBottle: number;
  isFeatured: boolean;
}

export interface Tournament {
  id: string;
  title: string;
  prizePool: number;
  entryFee: number;
  startDate: string;
  maxParticipants: number;
  currentRegistrations: number;
  status: 'draft' | 'pending' | 'live';
}

export interface HardwareRig {
  id: string;
  type: string;
  status: 'available' | 'maintenance' | 'occupied';
  health: number;
  hourlyRate: number;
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
  
  // Dining State
  diningMenu: MenuItem[];
  setDiningMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
  sommelierList: WineItem[];
  
  // Games State
  tournaments: Tournament[];
  hardwareRigs: HardwareRig[];
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const MOCK_PERSONAS: UserProfile[] = [
  { id: 'BOSS-001', name: 'Aliko Dangote', email: 'boss1@orient.com', role: 'admin_boss', division: 'global', avatar: 'AD' },
  { id: 'BOSS-002', name: 'Tony Elumelu', email: 'boss2@orient.com', role: 'admin_boss', division: 'global', avatar: 'TE' },
  { id: 'HOD-B', name: 'Chef Tunde', email: 'hod.bakery@orient.com', role: 'admin_head', division: 'bakery', avatar: 'CT' },
  { id: 'HOD-D', name: 'Sade Adu', email: 'hod.dining@orient.com', role: 'admin_head', division: 'dining', avatar: 'SA' },
  { id: 'HOD-G', name: 'Obi Okoro', email: 'hod.games@orient.com', role: 'admin_head', division: 'games', avatar: 'OO' },
  { id: 'HOD-L', name: 'Femi Kuti', email: 'hod.lounge@orient.com', role: 'admin_head', division: 'lounge', avatar: 'FK' },
  { id: 'HOD-M', name: 'Ngozi Iweala', email: 'hod.market@orient.com', role: 'admin_head', division: 'market', avatar: 'NI' },
  { id: 'HOD-W', name: 'Amina Mohammed', email: 'hod.water@orient.com', role: 'admin_head', division: 'water', avatar: 'AM' },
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
  
  // Multi-tier Requests State
  const [requests, setRequests] = useState<ApprovalRequest[]>([]);

  // Dining State
  const [diningMenu, setDiningMenu] = useState<MenuItem[]>([
    { id: 'MENU-001', name: 'Pounded Yam & Egusi', category: 'Traditional', price: 12500, description: 'Hand-pounded yam with rich egusi soup and assorted meats.', ingredients: ['Yam', 'Melon Seed', 'Palm Oil', 'Assorted Meat'], isAvailable: true, isChefSpecial: true, imageUrl: 'https://picsum.photos/seed/yam/400/300', status: 'live' },
    { id: 'MENU-002', name: 'Grilled Sea Bass', category: 'Continental', price: 18900, description: 'Fresh sea bass grilled with lemon butter sauce.', ingredients: ['Sea Bass', 'Lemon', 'Butter', 'Herbs'], isAvailable: true, isChefSpecial: false, imageUrl: 'https://picsum.photos/seed/fish/400/300', status: 'live' },
  ]);

  const [sommelierList] = useState<WineItem[]>([
    { id: 'WINE-001', name: 'Chateau Margaux', year: 2015, region: 'Bordeaux', notes: 'Elegant with silky tannins and deep berry notes.', priceGlass: 45000, priceBottle: 850000, isFeatured: true },
    { id: 'WINE-002', name: 'Dom Perignon', year: 2012, region: 'Champagne', notes: 'Luminous and structured with fine bubbles.', priceGlass: 25000, priceBottle: 250000, isFeatured: false },
  ]);

  // Games State
  const [tournaments, setTournaments] = useState<Tournament[]>([
    { id: 'TOUR-001', title: 'Cyber Odyssey: Lagos Open', prizePool: 50000000, entryFee: 15000, startDate: '2024-05-15', maxParticipants: 128, currentRegistrations: 94, status: 'live' },
  ]);

  const [hardwareRigs] = useState<HardwareRig[]>([
    { id: 'RIG-01', type: 'VR Predator', status: 'active', health: 98, hourlyRate: 15000 },
    { id: 'RIG-02', type: 'VR Predator', status: 'active', health: 92, hourlyRate: 15000 },
    { id: 'RIG-03', type: 'Racing Sim', status: 'occupied', health: 85, hourlyRate: 12000 },
    { id: 'RIG-04', type: 'Racing Sim', status: 'maintenance', health: 42, hourlyRate: 12000 },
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
    setRequests(prev => prev.map(r => {
      if (r.id === id) {
        // Apply logic changes if approved (e.g. updating menu item in live state)
        if (status === 'approved' && r.payload) {
           // Logic to sync staged payload to live would go here
        }
        return { ...r, status, declineReason: reason };
      }
      return r;
    }));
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
      canExecuteLocally,
      diningMenu,
      setDiningMenu,
      sommelierList,
      tournaments,
      hardwareRigs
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
