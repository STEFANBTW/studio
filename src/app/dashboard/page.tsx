"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Zap,
  CheckCircle2,
  Truck,
  Pizza
} from "lucide-react";
import { motion } from "framer-motion";
import { useRoles } from "@/context/role-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function OverviewPage() {
  const { role, division, getRoleTitle } = useRoles();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isBoss = role === 'admin_boss';
  const isHOD = role === 'admin_head';

  const getCommandStats = () => {
    if (isBoss) {
      return [
        { label: "Global Revenue", value: "₦12.4M", sub: "+12.5% Month-over-Month", icon: DollarSign, color: "text-emerald-500" },
        { label: "Pending CapEx Requests", value: "8", sub: "Awaiting CEO Sign-off", icon: ShieldCheck, color: "text-primary" },
        { label: "Active Incidents", value: "2", sub: "Critical Alerts in Games/Water", icon: AlertTriangle, color: "text-red-500" },
      ];
    }
    if (isHOD) {
      return [
        { label: "Division P&L", value: "₦1.8M", sub: "82% of Target Met", icon: TrendingUp, color: "text-primary" },
        { label: "Staff Requests", value: "5", sub: "Operational Approvals Pending", icon: Clock, color: "text-accent" },
        { label: "Low Stock Items", value: "12", sub: "Requires Immediate Order", icon: ShoppingBag, color: "text-orange-500" },
      ];
    }
    return [
      { label: "Open Tasks", value: "4", sub: "Due by End of Shift", icon: CheckCircle2, color: "text-primary" },
      { label: "Live Tickets", value: "12", sub: "Avg wait time: 14m", icon: Pizza, color: "text-accent" },
      { label: "Fleet Status", value: "3/5", sub: "Units currently on-route", icon: Truck, color: "text-muted-foreground" },
    ];
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      {/* Dynamic Command Header */}
      <motion.div 
        {...fadeInUp}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/20 text-primary border-primary/20 text-[9px] font-bold tracking-[0.2em] px-3">
              AUTH LEVEL: {role.toUpperCase()}
            </Badge>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">
            {isBoss ? "Mission Control" : `${division.toUpperCase()} HUB`}
          </h1>
          <p className="text-muted-foreground font-medium italic">
            Signed in as <span className="text-primary font-bold not-italic">{getRoleTitle()}</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
           <AnomalyDetector 
            metrics={{
              totalRevenue: isBoss ? 12450200 : 1250000,
              activeOrders: isBoss ? 142 : 24,
              onlineUsers: isBoss ? 892 : 12,
              lowStockAlerts: isBoss ? 12 : 2,
              recentActivityFeed: [
                `New CapEx Request: VR Rig Replacement`,
                `VIP Arrival: Chief Okoro in Dining`,
                `Logistics Alert: Route #5 Delay`,
                `Price Change Request: Sourdough Loaf`
              ]
            }}
          />
        </div>
      </motion.div>

      {/* Decision Support Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {getCommandStats().map((stat, idx) => (
          <motion.div
            key={stat.label}
            {...fadeInUp}
            transition={{ delay: idx * 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="bg-slate-900/40 border-white/5 gold-glow overflow-hidden relative backdrop-blur-xl group hover:border-primary/20 transition-all duration-500">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary/70 transition-colors">
                    {stat.label}
                  </p>
                  <stat.icon className={`w-4 h-4 ${stat.color} opacity-80`} />
                </div>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-4xl font-bold font-code text-white group-hover:scale-105 transition-transform duration-500">{stat.value}</h3>
                </div>
                <p className="text-[10px] text-muted-foreground/60 mt-1 uppercase font-bold tracking-tighter">
                  {stat.sub}
                </p>
              </div>
              <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-700" />
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Operations Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          className="lg:col-span-2"
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
        >
          <Card className="bg-slate-900/20 border-white/5 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col h-full">
            <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
              <div>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Performance Matrix
                </CardTitle>
                <CardDescription>Cross-division throughput analytics</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary text-[10px] py-1">ENCRYPTED FEED</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-8 min-h-[400px]">
              <RevenueChart />
            </CardContent>
          </Card>
        </motion.div>

        {/* Real-World Action Center */}
        <div className="space-y-6">
          <motion.h4 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.6 }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 px-2 font-code"
          >
            Decision Engine
          </motion.h4>
          
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.7 }}>
            <Card className="bg-primary/5 border-primary/10 hover:border-primary/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">VIP Alert</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">Chief Okoro Arrival</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Arriving in 12 mins. Table #4 reservation conflict detected.</p>
                <Button className="w-full h-8 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold uppercase border border-primary/20">
                  Authorize Table Bump
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.8 }}>
            <Card className="bg-red-500/5 border-red-500/10 hover:border-red-500/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-red-500 mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">System Health</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">VR Rig 04 Failure</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Rig 04 GPU thermal threshold exceeded. Maintenance required.</p>
                <Button className="w-full h-8 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-[10px] font-bold uppercase border border-red-500/20">
                  Log Repair Ticket
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.9 }}>
            <Card className="bg-sky-500/5 border-sky-500/10 hover:border-sky-500/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-sky-400 mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Water Logistics</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">Fleet Route #5 Delay</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Ahmed is 20m behind schedule. 12 subscribers impacted.</p>
                <Button className="w-full h-8 bg-sky-500/20 hover:bg-sky-500/30 text-sky-400 text-[10px] font-bold uppercase border border-sky-500/20">
                  Optimize Route #5
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Comprehensive Activity Log */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 1.0 }}>
        <Card className="bg-slate-900/40 border-white/5 shadow-2xl overflow-hidden backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between p-6">
            <div>
              <CardTitle className="text-xl font-bold text-white">Operational Activity</CardTitle>
              <CardDescription>Cross-division event ledger</CardDescription>
            </div>
            <Link href="/dashboard/analytics" className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
              View Analytics <ArrowRight className="w-3 h-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0 border-t border-white/5">
            <ActivityFeed />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
