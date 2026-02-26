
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
  Construction,
  Truck,
  Pizza
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoles } from "@/context/role-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function OverviewPage() {
  const { role, division } = useRoles();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isBoss = role === 'admin_boss';
  const isHOD = role === 'admin_head';

  // Role-specific Command Hub Data
  const getCommandStats = () => {
    if (isBoss) {
      return [
        { label: "Pending Approvals", value: "8", sub: "3 Critical HOD Requests", icon: Clock, color: "text-primary" },
        { label: "Global Revenue", value: "₦12.4M", sub: "+12% vs last month", icon: DollarSign, color: "text-emerald-500" },
        { label: "Active Incidents", value: "2", sub: "1 in Water, 1 in Games", icon: AlertTriangle, color: "text-red-500" },
      ];
    }
    if (isHOD) {
      return [
        { label: "Staff Requests", value: "5", sub: "Awaiting your decision", icon: Clock, color: "text-primary" },
        { label: `${division} Revenue`, value: "₦1.2M", sub: "On track for target", icon: DollarSign, color: "text-emerald-500" },
        { label: "Stock Alerts", value: "12", sub: "Items below threshold", icon: ShoppingBag, color: "text-orange-500" },
      ];
    }
    return [
      { label: "Assigned Tasks", value: "4", sub: "Due by end of shift", icon: CheckCircle2, color: "text-primary" },
      { label: "Active Orders", value: "12", sub: "3 in preparation", icon: ShoppingBag, color: "text-accent" },
      { label: "Shift Time", value: "05:12", sub: "2h 48m remaining", icon: Clock, color: "text-muted-foreground" },
    ];
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      {/* Header & Smart Anomaly Detector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">Command Channel Active</span>
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter mb-2">
            {isBoss ? "Mission Control" : isHOD ? `Department: ${division}` : `Station: ${division} OPS`}
          </h1>
          <p className="text-muted-foreground font-medium italic">
            {isBoss ? "Global oversight and capital authorization portal." : `Operational flow for the Orient ${division} division.`}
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
                `New Order #9842 from ${isBoss ? 'Bakery' : division} Division`,
                "Table #4 Reservation confirmed for Dining",
                "Inventory Alert: Raspberry Velvet Cake below threshold",
                "New User Signup: user_4291"
              ]
            }}
          />
        </div>
      </div>

      {/* Attention First: Command Hub Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {getCommandStats().map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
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

      {/* Smart Scenario Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Performance View */}
        <Card className="lg:col-span-2 bg-slate-900/20 border-white/5 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
            <div>
              <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Operations Matrix
              </CardTitle>
              <CardDescription>Visualizing efficiency and throughput</CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary text-[10px] py-1">REAL-TIME</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-8 min-h-[400px]">
            <RevenueChart />
          </CardContent>
        </Card>

        {/* Real-World Problem Solvers (Smart Cards) */}
        <div className="space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 px-2">Decision Support</h4>
          
          {/* Scenario 1: Bakery Waste Management */}
          { (division === 'bakery' || isBoss) && (
            <Card className="bg-orange-500/5 border-orange-500/10 hover:border-orange-500/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-orange-500 mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Inventory Optimization</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">Cake Expiry Risk</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">"Raspberry Velvet Cake" stock (12) expires in 4 hours. Historical data suggests only 3 will sell.</p>
                <Button className="w-full h-8 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 text-[10px] font-bold uppercase tracking-widest border border-orange-500/20">
                  Trigger 30% Flash Sale Request
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Scenario 2: Water Logistics Delay */}
          { (division === 'water' || isBoss) && (
            <Card className="bg-blue-500/5 border-blue-500/10 hover:border-blue-500/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-blue-400 mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Logistics Alert</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">Route #5 Delay</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Driver Ahmed is stuck in heavy traffic on Lagos Bypass. 15 subscribers pending delivery.</p>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 h-8 text-[10px] font-bold border-white/10">Notify Customers</Button>
                  <Button className="flex-1 h-8 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-[10px] font-bold uppercase border border-blue-500/20">
                    Reassign Driver
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Scenario 3: Dining VIP Conflict */}
          { (division === 'dining' || isBoss) && (
            <Card className="bg-primary/5 border-primary/10 hover:border-primary/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Guest Experience</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">VIP Arrival: Chief Okoro</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Arriving in 15 mins. Table #4 is currently occupied. Conflict detected.</p>
                <Button className="w-full h-8 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest border border-primary/20">
                  Prep Lounge Overflow Area
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Scenario 4: Games Maintenance */}
          { (division === 'games' || isBoss) && (
            <Card className="bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500/30 transition-all">
              <CardHeader className="p-4 pb-0">
                <div className="flex items-center gap-2 text-emerald-500 mb-1">
                  <Construction className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Fleet Maintenance</span>
                </div>
                <CardTitle className="text-sm font-bold text-white">VR Rig Health: 04</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground">Rig 04 has exceeded 50 operational hours since last sensor calibration.</p>
                <Button className="w-full h-8 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">
                  Schedule Calibration
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Activity Logs - Secondary focus */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <Card className="lg:col-span-3 bg-slate-900/40 border-white/5 shadow-2xl overflow-hidden flex flex-col backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between p-6">
            <div>
              <CardTitle className="text-xl font-bold text-white">Live Operations Feed</CardTitle>
              <CardDescription>Encrypted transactional activity across all nodes</CardDescription>
            </div>
            <Link href="/dashboard/analytics" className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
              View All Logs <ArrowRight className="w-3 h-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0 border-t border-white/5">
            <ActivityFeed />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
