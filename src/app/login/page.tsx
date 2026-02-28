'use client';

import { useRouter } from 'next/navigation';
import { useRoles, MOCK_PERSONAS, type UserProfile } from '@/context/role-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, LogIn, Users, Building2, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function LoginPage() {
  const { setCurrentUser } = useRoles();
  const router = useRouter();

  const handlePersonaSelect = (persona: UserProfile) => {
    setCurrentUser(persona);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Soft Background Accents */}
      <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-slate-100 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl space-y-10 relative z-10"
      >
        <div className="text-center space-y-3">
          <div className="mx-auto w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 uppercase">Orient Operations</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Omni Command Center • v3.0</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card className="border-slate-200 professional-shadow overflow-hidden h-[600px] flex flex-col">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg font-bold">Select Identity</CardTitle>
                <CardDescription className="text-xs">Choose a persona to simulate division-locked access control.</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-1">
                <ScrollArea className="h-full p-6">
                  <div className="grid grid-cols-1 gap-3">
                    {/* Bosses Section */}
                    <div className="mb-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Globe className="w-3 h-3" /> Global Executive (Tier 01)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {MOCK_PERSONAS.filter(p => p.role === 'admin_boss').map((persona) => (
                          <PersonaButton key={persona.id} persona={persona} onSelect={handlePersonaSelect} />
                        ))}
                      </div>
                    </div>

                    {/* HODs Section */}
                    <div className="mb-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Building2 className="w-3 h-3" /> Division Heads (Tier 02)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {MOCK_PERSONAS.filter(p => p.role === 'admin_head').map((persona) => (
                          <PersonaButton key={persona.id} persona={persona} onSelect={handlePersonaSelect} />
                        ))}
                      </div>
                    </div>

                    {/* Staff Section */}
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Users className="w-3 h-3" /> Operational Staff (Tier 03)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {MOCK_PERSONAS.filter(p => p.role === 'admin_staff').map((persona) => (
                          <PersonaButton key={persona.id} persona={persona} onSelect={handlePersonaSelect} />
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-200 professional-shadow">
              <CardHeader className="bg-primary/5 border-b border-primary/10">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
                  <ShieldCheck className="w-4 h-4" /> RBAC Logic
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest mb-1">Division Locking</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Staff and HODs can only see their assigned division node. All other divisions are purged from view.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest mb-1">Approval Engine</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Restricted actions generate real-time proposals for superior review.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest mb-1">Global Visibility</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Bosses have the unique ability to toggle between all 6 division nodes.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Status</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-slate-700">All Nodes Nominal</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest">
          Orient Internal Governance Protocol • Mock Prototype
        </p>
      </motion.div>
    </div>
  );
}

function PersonaButton({ persona, onSelect }: { persona: UserProfile, onSelect: (p: UserProfile) => void }) {
  return (
    <button
      onClick={() => onSelect(persona)}
      className="group flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-all text-left professional-shadow"
    >
      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs group-hover:bg-primary group-hover:text-white transition-colors">
        {persona.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-slate-900 truncate">{persona.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <Badge variant="outline" className="text-[8px] uppercase tracking-tighter bg-slate-50 py-0 h-4 font-bold border-slate-200 text-slate-500">
            {persona.role.split('_')[1]}
          </Badge>
          <span className="text-[9px] text-slate-400 uppercase font-bold truncate">
            {persona.division}
          </span>
        </div>
      </div>
      <LogIn className="w-4 h-4 text-slate-300 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
    </button>
  );
}
