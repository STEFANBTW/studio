
"use client";

import { useState } from "react";
import { useRoles } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ApprovalQueue, type Proposal } from "@/components/dashboard/approval-queue";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { Gamepad2, Trophy, Monitor, Zap, ShieldCheck, Activity, Cpu, AlertTriangle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "GP-001", type: "Metadata", item: "Cyber Odyssey Prize Pool", oldValue: "₦25,000,000", newValue: "₦50,000,000", staff: "Staff Liam", timestamp: "02:30 PM", division: "games" },
  { id: "GP-002", type: "Promo", item: "Lagos Saber VIP Pass", oldValue: "₦15,000", newValue: "₦12,500 (Limited)", staff: "Staff Liam", timestamp: "03:15 PM", division: "games" },
];

export default function GamesCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Sanction Approved", description: "Tournament settings updated globally." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Sanction Denied", description: `Feedback: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-500/10 border-blue-500/20 text-blue-400 uppercase text-[9px] tracking-widest font-bold">
              Division: Games Arena
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Arena Command</h1>
          <p className="text-muted-foreground font-medium italic">VR Rig Telemetry & Tournament Control</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Kill Switch: Global Rigs" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Sanction Match Results" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="hardware" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="hardware" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Monitor className="w-3.5 h-3.5 mr-2" /> Rig Telemetry
              </TabsTrigger>
              <TabsTrigger value="tournament" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Trophy className="w-3.5 h-3.5 mr-2" /> Tournament Director
              </TabsTrigger>
              <TabsTrigger value="library" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Gamepad2 className="w-3.5 h-3.5 mr-2" /> Experience Library
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hardware" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['RIG-01 (Lagos Saber)', 'RIG-02 (Lagos Saber)', 'RIG-03 (Sahara Heat)', 'RIG-04 (Sahara Heat)'].map((rig, i) => (
                  <Card key={rig} className="bg-slate-900/40 border-white/5 p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-white uppercase tracking-widest">{rig}</h4>
                      <Badge variant="outline" className={`text-[8px] ${i === 3 ? 'text-red-500 border-red-500/20' : 'text-emerald-500 border-emerald-500/20'}`}>
                        {i === 3 ? 'MAINTENANCE' : 'ACTIVE'}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-tighter">
                        <span className="text-muted-foreground">Thermal Stability</span>
                        <span className={i === 3 ? 'text-red-500' : 'text-emerald-500'}>{i === 3 ? 'CRITICAL' : 'OPTIMAL'}</span>
                      </div>
                      <Progress value={i === 3 ? 42 : 98} className="h-1.5 bg-slate-950" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-tighter">GPU: {i === 3 ? '42%' : '98%'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Lat: 4ms</span>
                      </div>
                    </div>
                    <ActionGuard 
                      sensitivity={i === 3 ? 'high' : 'low'} 
                      actionLabel={i === 3 ? "Authorize Fleet Repair" : "Run Diagnostic"} 
                      className="w-full mt-2" 
                    />
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tournament">
              <Card className="bg-slate-900/40 border-white/5 p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-white tracking-tighter">Cyber Odyssey Bracket</h3>
                    <p className="text-xs text-muted-foreground italic">Current Round: Quarter-Finals (Round 3)</p>
                  </div>
                  <ActionGuard sensitivity="high" actionLabel="Finalize Prize Payout" />
                </div>
                <div className="p-8 bg-blue-500/5 border border-blue-500/10 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <Trophy className="w-24 h-24 text-blue-500/10 -rotate-12" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Tournament Stats</h4>
                      <div className="space-y-2">
                        <p className="text-3xl font-bold text-white">₦50.0M</p>
                        <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">Total Prize Pool</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Registrations</h4>
                      <div className="space-y-2">
                        <p className="text-3xl font-bold text-white">128/128</p>
                        <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">Capacity Reached</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Button className="w-full bg-primary text-primary-foreground font-bold text-[10px] uppercase tracking-[0.2em] h-12">
                        Update Bracket
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="library">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Lagos Saber', type: 'VR Rhythm', difficulty: 'Hard', active: 12 },
                  { title: 'Sahara Heat', type: 'VR Racing', difficulty: 'Medium', active: 8 },
                ].map(exp => (
                  <Card key={exp.title} className="bg-slate-900/40 border-white/5 p-6 hover:border-blue-500/20 transition-all group cursor-pointer">
                    <div className="flex justify-between mb-4">
                      <Badge className="bg-blue-500/20 text-blue-400">{exp.type}</Badge>
                      <Badge variant="outline" className="border-white/10">{exp.difficulty}</Badge>
                    </div>
                    <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{exp.title}</h4>
                    <p className="text-xs text-muted-foreground mt-2">Currently being experienced by {exp.active} pilots.</p>
                    <ActionGuard sensitivity="high" actionLabel="Update Meta" className="w-full mt-6" />
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card className="bg-blue-500/5 border-blue-500/20 backdrop-blur-xl">
            <CardHeader className="bg-blue-500/10 border-b border-blue-500/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-blue-400">
                <ShieldCheck className="w-4 h-4" /> Sanctioning Hub
              </CardTitle>
              <CardDescription className="text-blue-400/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Reviewing Staff Proposals" : "Awaiting Sanction"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <ApprovalQueue 
                proposals={proposals} 
                onApprove={handleApprove} 
                onDecline={handleDecline} 
              />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/40 border-white/5 p-6 space-y-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50">System Logs</h3>
            <div className="space-y-4">
              <div className="p-3 bg-slate-950 border border-white/5 rounded-lg flex gap-3">
                <AlertTriangle className="w-4 h-4 text-red-500 mt-1" />
                <div>
                  <p className="text-[10px] font-bold text-white">RIG-04 Critical Failure</p>
                  <p className="text-[9px] text-muted-foreground">Thermal breach detected at 14:02.</p>
                </div>
              </div>
              <div className="p-3 bg-slate-950 border border-white/5 rounded-lg flex gap-3">
                <Zap className="w-4 h-4 text-primary mt-1" />
                <div>
                  <p className="text-[10px] font-bold text-white">Network Node Re-synced</p>
                  <p className="text-[9px] text-muted-foreground">Latency restored to 4ms avg.</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/10 text-[10px] font-bold uppercase tracking-widest h-10">
              Export Audit Trail
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
