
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
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-[100] h-16 bg-slate-950/80 backdrop-blur-2xl border-t border-white/5 flex items-center justify-center px-8"
    >
      <div className="max-w-[1400px] w-full flex items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg border border-primary/20">
            <Command className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Identity Matrix</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-bold">Simulator Mode</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] whitespace-nowrap">Authority Level:</label>
            <Select value={role} onValueChange={(val) => setRole(val as UserRole)}>
              <SelectTrigger className="h-9 w-[220px] text-[10px] font-bold bg-slate-900 border-white/5 focus:ring-primary/50 uppercase tracking-wider text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white">
                <SelectItem value="admin_boss" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">👑 BOSS (CEO)</SelectItem>
                <SelectItem value="admin_head" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🛡️ HOD (Head)</SelectItem>
                <SelectItem value="admin_staff" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">👷 STAFF (Ops)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] whitespace-nowrap">Active Node:</label>
            <Select value={division} onValueChange={(val) => setDivision(val as DivisionId)}>
              <SelectTrigger className="h-9 w-[200px] text-[10px] font-bold bg-slate-900 border-white/5 focus:ring-primary/50 uppercase tracking-wider text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white">
                {isBoss && <SelectItem value="global" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🌐 Global (HQ)</SelectItem>}
                <SelectItem value="bakery" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🍞 Bakery</SelectItem>
                <SelectItem value="dining" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🍽️ Dining</SelectItem>
                <SelectItem value="games" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🎮 Games</SelectItem>
                <SelectItem value="lounge" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🍸 Lounge</SelectItem>
                <SelectItem value="market" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">🛒 Market</SelectItem>
                <SelectItem value="water" className="text-[10px] font-bold uppercase tracking-wider focus:bg-primary/20 cursor-pointer">💧 Water</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="hidden xl:flex flex-col items-end border-l border-white/5 pl-8">
           <span className="text-[10px] font-bold text-white uppercase tracking-widest">Simulation Active</span>
           <span className="text-[8px] text-muted-foreground font-code uppercase tracking-tighter">Current: {role} @ {division}</span>
        </div>
      </div>
    </motion.div>
  );
}
