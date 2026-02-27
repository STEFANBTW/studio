
"use client";

import { useState } from "react";
import { useRoles } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApprovalQueue, type Proposal } from "@/components/dashboard/approval-queue";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { Wine, Zap, Users, Calendar, Search, Plus, GlassWater } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "LP-001", type: "Price", item: "The Lab: Experiment #402", oldValue: "₦12,000", newValue: "₦15,500", staff: "Staff Felix", timestamp: "04:30 PM", division: "lounge" },
  { id: "LP-002", type: "Metadata", item: "VIP Section A", oldValue: "General Access", newValue: "Reserved: Elite Members", staff: "Staff Felix", timestamp: "05:15 PM", division: "lounge" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function LoungeCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Atmosphere Updated", description: "Lounge live settings published." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Update Rejected", description: `HOD Feedback: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-purple-500/10 border-purple-500/20 text-purple-400 uppercase text-[9px] tracking-widest font-bold">
              Division: Velvet Lounge
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Lounge Command</h1>
          <p className="text-muted-foreground font-medium italic">VIP Bookings & Mixology Lab Experiments</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Audit Spirit Inventory" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Draft Guest List" />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="mixology" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="mixology" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <GlassWater className="w-3.5 h-3.5 mr-2" /> The Lab
              </TabsTrigger>
              <TabsTrigger value="bookings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <Calendar className="w-3.5 h-3.5 mr-2" /> VIP Bookings
              </TabsTrigger>
              <TabsTrigger value="spirits" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <Wine className="w-3.5 h-3.5 mr-2" /> Premium Spirits
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mixology" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-900/40 border-white/5 p-6 space-y-4 backdrop-blur-xl">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Atmosphere Visualizer</h3>
                  <div className="aspect-video bg-slate-950 rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden group">
                     <video 
                      autoPlay 
                      loop 
                      muted 
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
                    >
                      <source src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHp1eHhkd3R4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKDkDbIDJieKbVm/giphy.mp4" type="video/mp4" />
                    </video>
                    <div className="relative z-10 text-center space-y-2">
                      <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">Visualizer Sync: ACTIVE</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="border-white/10 bg-white/5 text-[9px] font-bold uppercase tracking-widest">Slow Flow</Button>
                    <Button variant="outline" className="border-primary/20 bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-widest">Pulse Mode</Button>
                  </div>
                </Card>

                <Card className="bg-slate-900/40 border-white/5 p-6 space-y-4 backdrop-blur-xl">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">The Lab Experiments</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Experiment #402', status: 'Drafting', trend: '+12%' },
                      { name: 'Velvet Nebula', status: 'Live', trend: '+45%' },
                      { name: 'Zobo infusion v2', status: 'Testing', trend: 'New' },
                    ].map(exp => (
                      <div key={exp.name} className="p-3 bg-slate-950 border border-white/5 rounded-lg flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{exp.name}</p>
                          <p className="text-[9px] text-muted-foreground uppercase">{exp.status}</p>
                        </div>
                        <Badge className="bg-primary/20 text-primary border-none text-[9px]">{exp.trend}</Badge>
                      </div>
                    ))}
                    <ActionGuard sensitivity="high" actionLabel="Deploy Experiment" className="w-full" />
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="bookings">
               <Card className="bg-slate-900/40 border-white/5 p-8 flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Velvet Rope Manager</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mt-2">Manage VIP arrival flows, table assignments, and guest list verification.</p>
                </div>
                <div className="grid grid-cols-5 gap-3 w-full max-w-lg">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                    <div key={i} className={`aspect-square rounded-xl border border-white/10 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:scale-105 ${i < 4 ? 'bg-primary/20 border-primary/40' : 'bg-slate-950 hover:border-primary/20'}`}>
                      <span className="text-[10px] font-bold text-white">V-{i}</span>
                      <Badge className={`text-[8px] h-3 px-1 border-none ${i < 4 ? 'bg-primary text-primary-foreground' : 'bg-emerald-500/20 text-emerald-500'}`}>
                        {i < 4 ? 'OCC' : 'AV'}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <ActionGuard sensitivity="low" actionLabel="Open Reservation Flow" />
                  <ActionGuard sensitivity="high" actionLabel="Block VIP Section" variant="outline" />
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="spirits">
               <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div className="relative max-w-sm flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search spirits vault..." className="pl-10 bg-slate-950 border-white/10 h-10 text-white" />
                  </div>
                  <Button variant="outline" size="sm" className="bg-white/5 border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
                    <Plus className="w-3.5 h-3.5 mr-2" /> Add Selection
                  </Button>
                </div>
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-white/5">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Spirit</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Type</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Measure (oz)</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Status</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Moderation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: 'Macallan 18', type: 'Single Malt', measure: 22, status: 'Active' },
                      { name: 'Clase Azul Reposado', type: 'Tequila', measure: 8, status: 'Low Stock' },
                      { name: 'Hennessy Paradis', type: 'Cognac', measure: 14, status: 'Active' },
                    ].map((item) => (
                      <TableRow key={item.name} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-bold text-white">{item.name}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{item.type}</TableCell>
                        <TableCell className="font-code text-xs text-white">{item.measure}oz remaining</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`text-[8px] tracking-widest ${item.status === 'Low Stock' ? 'border-red-500/30 text-red-500' : 'border-emerald-500/30 text-emerald-500'}`}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <ActionGuard sensitivity="high" actionLabel="Log Pour" size="sm" variant="ghost" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.4 }} className="space-y-8">
          <Card className="bg-purple-500/5 border-purple-500/20 backdrop-blur-xl">
            <CardHeader className="bg-purple-500/10 border-b border-purple-500/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-purple-400">
                <GlassWater className="w-4 h-4" /> Lab & VIP Feed
              </CardTitle>
              <CardDescription className="text-purple-400/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Sanctioning Proposals" : "Your Staged Edits"}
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

          <Card className="bg-slate-900/40 border-white/5 p-6 space-y-6 backdrop-blur-xl">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50">Lounge Vitals</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">VIP Occupancy</span>
                  <span className="text-emerald-500">Peak Flow</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-[92%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">Experiment Conversion</span>
                  <span className="text-primary">+24.5%</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[78%]" />
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/10 text-[10px] font-bold uppercase tracking-widest h-10 text-white">
              View Detailed Analytics
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
