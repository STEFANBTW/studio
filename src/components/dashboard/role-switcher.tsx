"use client";

import { useRoles, UserRole, DivisionId } from '@/context/role-context';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShieldCheck, User, Users } from 'lucide-react';

export function RoleSwitcher() {
  const { role, division, setRole, setDivision } = useRoles();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 p-3 bg-slate-900/90 border border-white/10 rounded-xl shadow-2xl backdrop-blur-sm">
      <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Dev: Role Switcher</p>
      
      <div className="flex gap-2">
        <Select value={role} onValueChange={(val) => setRole(val as UserRole)}>
          <SelectTrigger className="h-8 w-[120px] text-[10px] bg-slate-950 border-white/10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-950 border-white/10">
            <SelectItem value="admin_boss">BOSS (CEO)</SelectItem>
            <SelectItem value="admin_head">HOD</SelectItem>
            <SelectItem value="admin_staff">STAFF</SelectItem>
          </SelectContent>
        </Select>

        <Select value={division} onValueChange={(val) => setDivision(val as DivisionId)}>
          <SelectTrigger className="h-8 w-[120px] text-[10px] bg-slate-950 border-white/10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-950 border-white/10">
            <SelectItem value="global">Global</SelectItem>
            <SelectItem value="bakery">Bakery</SelectItem>
            <SelectItem value="dining">Dining</SelectItem>
            <SelectItem value="games">Games</SelectItem>
            <SelectItem value="lounge">Lounge</SelectItem>
            <SelectItem value="market">Market</SelectItem>
            <SelectItem value="water">Water</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}