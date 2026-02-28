'use client';

import { useRouter } from 'next/navigation';
import { useRoles, MOCK_PERSONAS, type UserProfile } from '@/context/role-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, LogIn, Building2, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const { setCurrentUser } = useRoles();
  const router = useRouter();

  const handlePersonaSelect = (persona: UserProfile) => {
    setCurrentUser(persona);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl space-y-8 relative z-10"
      >
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 mb-6">
            <ShieldCheck className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold tracking-tighter text-white uppercase font-headline italic">ORIENT</h1>
          <p className="text-primary font-bold uppercase tracking-[0.3em] text-[10px]">Omni Command Center • v2.0</p>
        </div>

        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-2xl shadow-2xl overflow-hidden">
          <CardHeader className="text-center pb-8 border-b border-white/5">
            <CardTitle className="text-xl font-bold text-white tracking-tight">Identity Verification</CardTitle>
            <CardDescription className="text-muted-foreground text-xs uppercase tracking-widest font-bold">
              Select a Test Persona to Authorize Session
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_PERSONAS.map((persona) => (
                <button
                  key={persona.id}
                  onClick={() => handlePersonaSelect(persona)}
                  className="group relative flex items-center gap-4 p-4 bg-slate-950/50 border border-white/5 rounded-xl hover:border-primary/50 transition-all text-left"
                >
                  <Avatar className="h-12 w-12 border border-white/10 bg-primary/10 text-primary font-bold">
                    <AvatarFallback>{persona.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">{persona.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-[8px] uppercase tracking-tighter bg-white/5 border-none">
                        {persona.role.replace('admin_', '')}
                      </Badge>
                      <span className="text-[9px] text-muted-foreground uppercase font-bold truncate">
                        {persona.division}
                      </span>
                    </div>
                  </div>
                  <LogIn className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                <Building2 className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">6 Divisions</p>
                  <p className="text-[9px] text-muted-foreground">Isolated Workflows</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                <UserCircle className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">RBAC Enabled</p>
                  <p className="text-[9px] text-muted-foreground">Approval Engine Active</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest">
          Orient Corporate Governance Protocol • Encrypted Session
        </p>
      </motion.div>
    </div>
  );
}
