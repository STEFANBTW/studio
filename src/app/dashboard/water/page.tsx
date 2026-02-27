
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
import { Droplets, ShieldCheck, Truck, BarChart3, Search, Plus, FileText, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "WP-001", type: "Price", item: "Bulk Subscription: Tier 3", oldValue: "₦45,000", newValue: "₦52,000", staff: "Staff Sarah", timestamp: "02:30 PM", division: "water" },
  { id: "WP-002", type: "Metadata", item: "7-Step Filtration Process", oldValue: "Standard Reverse Osmosis", newValue: "Nano-Carbon Re-mineralization", staff: "Staff Sarah", timestamp: "03:15 PM", division: "water" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function WaterCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Protocol Published", description: "Purity standards updated globally." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Proposal Rejected", description: `Feedback: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-sky-500/10 border-sky-500/20 text-sky-400 uppercase text-[9px] tracking-widest font-bold">
              Division: Purity & Logistics
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Water Command</h1>
          <p className="text-muted-foreground font-medium italic">7-Step Filtration Logs & Fleet Operations</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Audit Quality Logs" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Optimize Fleet Route" />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="quality" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="quality" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6 text-white">
                <ShieldCheck className="w-3.5 h-3.5 mr-2" /> Purity Logbook
              </TabsTrigger>
              <TabsTrigger value="logistics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6 text-white">
                <Truck className="w-3.5 h-3.5 mr-2" /> Logistics Hub
              </TabsTrigger>
              <TabsTrigger value="impact" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6 text-white">
                <BarChart3 className="w-3.5 h-3.5 mr-2" /> Community Impact
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quality" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'pH Level', value: '7.2', status: 'Optimal', icon: Droplets, color: 'text-sky-400' },
                  { label: 'TDS Level', value: '125ppm', status: 'Nominal', icon: ShieldCheck, color: 'text-emerald-500' },
                  { label: 'Filter Life', value: '82%', status: 'Active', icon: Settings, color: 'text-amber-500' },
                ].map(metric => (
                  <Card key={metric.label} className="bg-slate-900/40 border-white/5 p-6 space-y-4 backdrop-blur-xl">
                    <div className="flex justify-between items-center">
                      <metric.icon className={`w-5 h-5 ${metric.color}`} />
                      <Badge className="bg-slate-950 text-[8px] uppercase">{metric.status}</Badge>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{metric.label}</h4>
                      <p className="text-3xl font-code font-bold text-white">{metric.value}</p>
                    </div>
                    <ActionGuard sensitivity="high" actionLabel="Log Reading" size="sm" className="w-full" />
                  </Card>
                ))}
              </div>

              <Card className="mt-8 bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden">
                <CardHeader className="p-6 border-b border-white/5">
                  <CardTitle className="text-sm font-bold text-white uppercase tracking-widest">7-Step Filtration Audit</CardTitle>
                </CardHeader>
                <div className="p-6 grid grid-cols-1 md:grid-cols-7 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7].map(step => (
                    <div key={step} className="flex flex-col items-center gap-3 p-4 bg-slate-950 border border-white/10 rounded-xl">
                      <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary text-xs">
                        {step}
                      </div>
                      <Badge variant="outline" className="text-[8px] text-emerald-500 border-emerald-500/20">VERIFIED</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="logistics">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Active Delivery Fleet</h3>
                  <div className="flex gap-2">
                    <Badge className="bg-sky-500/10 text-sky-400 border-none">12 En-route</Badge>
                    <Badge className="bg-emerald-500/10 text-emerald-500 border-none">4 Delivered</Badge>
                  </div>
                </div>
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-white/5">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Truck ID</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Driver</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Zone</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Load</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Moderation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: 'WTR-005', driver: 'Ahmed', zone: 'Lekki Phase 1', load: '95%' },
                      { id: 'WTR-012', driver: 'Sarah', zone: 'Victoria Island', load: '40%' },
                      { id: 'WTR-008', driver: 'John', zone: 'Ikeja', load: '0%' },
                    ].map((truck) => (
                      <TableRow key={truck.id} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-code text-xs text-white">{truck.id}</TableCell>
                        <TableCell className="text-sm text-white font-bold">{truck.driver}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{truck.zone}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-sky-400" style={{ width: truck.load }} />
                            </div>
                            <span className="text-[10px] text-white font-bold">{truck.load}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <ActionGuard sensitivity="low" actionLabel="Reroute" size="sm" variant="ghost" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="impact">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-900/40 border-white/5 p-8 space-y-4 backdrop-blur-xl">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Sustainability Metrics</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Single-use Plastic Saved</p>
                        <p className="text-3xl font-bold text-white tracking-tighter">1.2M Units</p>
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-500">+12% vs last month</Badge>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Community Reach</p>
                        <p className="text-3xl font-bold text-white tracking-tighter">14,200 People</p>
                      </div>
                      <Badge className="bg-primary/20 text-primary">New Zone Added</Badge>
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-900/40 border-white/5 p-8 space-y-4 backdrop-blur-xl">
                   <h3 className="text-sm font-bold text-white uppercase tracking-widest">Impact Stories CMS</h3>
                   <div className="space-y-3">
                    {[
                      { title: 'New Well in Ogun', date: 'Oct 24, 2024', status: 'Live' },
                      { title: 'Sustainability Report Q3', date: 'Sept 12, 2024', status: 'Staged' },
                    ].map(story => (
                      <div key={story.title} className="p-4 bg-slate-950 border border-white/5 rounded-xl flex items-center justify-between group">
                        <div>
                          <p className="text-xs font-bold text-white">{story.title}</p>
                          <p className="text-[9px] text-muted-foreground uppercase">{story.date}</p>
                        </div>
                        <Badge variant="outline" className={`text-[8px] ${story.status === 'Live' ? 'text-emerald-500' : 'text-amber-500'}`}>{story.status}</Badge>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full border-dashed border-white/10 bg-transparent text-muted-foreground hover:text-white hover:bg-white/5">
                      <Plus className="w-4 h-4 mr-2" /> Draft New Story
                    </Button>
                   </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.4 }} className="space-y-8">
          <Card className="bg-sky-500/5 border-sky-500/20 backdrop-blur-xl">
            <CardHeader className="bg-sky-500/10 border-b border-sky-500/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-sky-400">
                <FileText className="w-4 h-4" /> Quality Approvals
              </CardTitle>
              <CardDescription className="text-sky-400/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Sanctioning Lab Reports" : "Awaiting Verification"}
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
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50">Logistics Health</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">Fleet Utilization</span>
                  <span className="text-emerald-500">Peak</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-400 w-[94%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">Purity Compliance</span>
                  <span className="text-emerald-500">100%</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-full" />
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/10 text-[10px] font-bold uppercase tracking-widest h-10 text-white">
              View Detailed Operations
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
