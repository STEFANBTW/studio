
"use client";

import { useRoles, UserRole, DivisionId } from '@/context/role-context';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Command } from 'lucide-react';
import { motion } from 'framer-motion';

export function RoleSwitcher() {
  const { role, division, setRole, setDivision } = useRoles();

  const isBoss = role === 'admin_boss';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 p-4 bg-slate-900/95 border border-primary/20 rounded-2xl shadow-[0_0_50px_-12px_rgba(212,175,55,0.3)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-2 mb-1 px-1">
        <Command className="w-3.5 h-3.5 text-primary" />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Identity Matrix</p>
      </div>
      
      <div className="flex flex-col gap-2">
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest px-1">Authority Level</label>
          <Select value={role} onValueChange={(val) => setRole(val as UserRole)}>
            <SelectTrigger className="h-9 w-[180px] text-[10px] font-bold bg-slate-950 border-white/5 focus:ring-primary/50 uppercase tracking-wider text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-950 border-white/10 text-white">
              <SelectItem value="admin_boss" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">👑 BOSS (CEO)</SelectItem>
              <SelectItem value="admin_head" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🛡️ HOD (Head)</SelectItem>
              <SelectItem value="admin_staff" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">👷 STAFF (Ops)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest px-1">Active Division</label>
          <Select value={division} onValueChange={(val) => setDivision(val as DivisionId)}>
            <SelectTrigger className="h-9 w-[180px] text-[10px] font-bold bg-slate-950 border-white/5 focus:ring-primary/50 uppercase tracking-wider text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-950 border-white/10 text-white">
              {/* Requirement: Only Boss can see Global */}
              {isBoss && <SelectItem value="global" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🌐 Global (HQ)</SelectItem>}
              <SelectItem value="bakery" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🍞 Bakery</SelectItem>
              <SelectItem value="dining" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🍽️ Dining</SelectItem>
              <SelectItem value="games" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🎮 Games</SelectItem>
              <SelectItem value="lounge" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🍸 Lounge</SelectItem>
              <SelectItem value="market" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">🛒 Market</SelectItem>
              <SelectItem value="water" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20">💧 Water</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="pt-2 border-t border-white/5">
        <p className="text-[8px] text-center text-muted-foreground font-code uppercase tracking-tighter">
          Dev Mode: {role.split('_')[1]} @ {division}
        </p>
      </div>
    </motion.div>
  );
}
