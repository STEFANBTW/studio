'use client';

import { useRoles } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { RequestStatusTable } from "@/components/dashboard/request-status";
import { 
  Building2, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Zap,
  DollarSign
} from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardOverview() {
  const { currentUser, activeDivisionView } = useRoles();

  if (!currentUser) return null;

  const isBoss = currentUser.role === 'admin_boss';
  const displayDivision = isBoss ? activeDivisionView : currentUser.division;

  return (
    <div className="space-y-10 max-w-[1600px] mx-auto pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-10"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Badge className="bg-primary/20 text-primary border-primary/20 text-[9px] font-bold tracking-[0.2em] px-3 italic">
              NODE: {displayDivision.toUpperCase()}
            </Badge>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold text-white tracking-tighter uppercase font-headline italic">
            Command Center
          </h1>
          <p className="text-muted-foreground font-medium flex items-center gap-2">
            System Operational Status: <span className="text-emerald-500 font-bold uppercase tracking-widest text-xs">Nominal</span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
           <ActionGuard 
            sensitivity="high" 
            actionLabel="Global Resync" 
            description="Forces all IoT division nodes to re-authenticate with the core."
            variant="outline" 
            className="border-white/10"
          />
          <ActionGuard 
            sensitivity="low" 
            actionLabel="Update Division Meta" 
            description="Modify display names and operational categories for the division."
            className="bg-primary hover:bg-primary/90"
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Throughput", value: "94.2%", icon: Activity, trend: "+2.1%", color: "text-emerald-500" },
          { label: "Active Staff", value: "24", icon: Users, trend: "Stable", color: "text-primary" },
          { label: "Revenue Index", value: "₦1.8M", icon: DollarSign, trend: "+12.5%", color: "text-accent" },
          { label: "Alert Latency", value: "4ms", icon: Zap, trend: "-1ms", color: "text-sky-400" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-slate-900/40 border-white/5 overflow-hidden group hover:border-primary/20 transition-all backdrop-blur-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{stat.label}</p>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold font-code text-white">{stat.value}</h3>
                  <span className="text-[10px] text-emerald-500 font-bold">{stat.trend}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="operations" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6 w-fit">
              <TabsTrigger value="operations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-8">
                Operations
              </TabsTrigger>
              <TabsTrigger value="requests" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-8">
                My Node Proposals
              </TabsTrigger>
            </TabsList>

            <TabsContent value="operations" className="mt-0">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
                <CardHeader className="border-b border-white/5 p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-white tracking-tight uppercase italic">Division Intelligence</CardTitle>
                      <CardDescription>Real-time telemetry from the {displayDivision} node.</CardDescription>
                    </div>
                    <Building2 className="w-8 h-8 text-white/5" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Sensitive Controls</h4>
                        <div className="space-y-3">
                          <ActionGuard 
                            sensitivity="high" 
                            actionLabel="Flush Division Cache" 
                            description="Clears all temporary data for this node. High sensitivity."
                            oldValue="Cache: 2.4GB"
                            newValue="Cache: 0MB"
                            className="w-full justify-start h-12" 
                          />
                          <ActionGuard 
                            sensitivity="high" 
                            actionLabel="Modify Shift Schedule" 
                            description="Requires Head of Division authorization."
                            className="w-full justify-start h-12" 
                          />
                          <ActionGuard 
                            sensitivity="low" 
                            actionLabel="Trigger Safety Drill" 
                            description="Alerts all staff in the division."
                            className="w-full justify-start h-12" 
                          />
                        </div>
                      </div>
                      <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 flex flex-col justify-center items-center text-center space-y-4">
                        <ShieldCheck className="w-12 h-12 text-primary/50" />
                        <div>
                          <h4 className="text-sm font-bold text-white mb-2 italic">Integrity Verification</h4>
                          <p className="text-[10px] text-muted-foreground leading-relaxed uppercase tracking-widest">
                            Your actions are being logged by Orient Governance. <br/>Tier 0{currentUser.role === 'admin_boss' ? '1' : '3'} session active.
                          </p>
                        </div>
                      </div>
                   </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="requests">
               <RequestStatusTable />
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card className="bg-slate-900/40 border-white/5 p-8 backdrop-blur-xl">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 mb-8 font-code">Market Intel</h3>
            <div className="space-y-6">
              {[
                { label: "Supply Chain", status: "Nominal", color: "text-emerald-500" },
                { label: "Staff Overhead", status: "Optimal", color: "text-emerald-500" },
                { label: "Division Drift", status: "2% High", color: "text-amber-500" },
              ].map(intel => (
                <div key={intel.label} className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">{intel.label}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${intel.color}`}>{intel.status}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/5">
              <p className="text-[9px] text-muted-foreground italic leading-relaxed font-medium">
                "The core objective of Orient is precision. Every node must operate within the 5% efficiency threshold."
              </p>
            </div>
          </Card>

          <Card className="bg-primary/5 border-primary/20 p-8 text-center space-y-4">
            <TrendingUp className="w-8 h-8 text-primary mx-auto" />
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">Growth Forecast</h4>
            <p className="text-2xl font-bold font-code text-white">+18.4%</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-bold italic">Next Quarter Projection</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
