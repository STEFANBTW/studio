"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { DollarSign, ShoppingBag, Users, AlertTriangle, TrendingUp, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useRoles } from "@/context/role-context";

export default function OverviewPage() {
  const { role, division } = useRoles();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isBoss = role === 'admin_boss';

  const stats = [
    {
      title: isBoss ? "Global Revenue" : `${division} Revenue`,
      value: isBoss ? "₦12,450,200" : "₦1,250,000",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-primary",
      bg: "bg-primary/10",
      visible: role !== 'admin_staff'
    },
    {
      title: "Active Orders",
      value: isBoss ? "142" : "24",
      change: "+4",
      icon: ShoppingBag,
      color: "text-accent",
      bg: "bg-accent/10",
      visible: true
    },
    {
      title: "Active Staff",
      value: isBoss ? "892" : "12",
      change: "Stable",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      visible: true
    },
    {
      title: "Alerts",
      value: isBoss ? "12" : "2",
      change: "Action Required",
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-500/10",
      visible: true
    },
  ].filter(s => s.visible);

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Orient Authorized Access</span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">
            {isBoss ? "Mission Control" : `Operations: ${division}`}
          </h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            {isBoss ? "Omni-channel oversight for the Orient Executive Board." : `Division-specific operational metrics for ${division}.`}
          </p>
        </div>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-slate-900/40 border-white/5 gold-glow overflow-hidden relative backdrop-blur-md">
              <div className={`absolute top-0 right-0 p-3 ${stat.bg} rounded-bl-3xl`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{stat.title}</CardDescription>
                <CardTitle className="text-3xl font-bold font-code text-white mt-1">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`bg-transparent text-[10px] border-white/10 ${stat.change.includes('+') ? 'text-emerald-500' : 'text-primary'}`}>
                    {stat.change}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-code">Verified Log</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-slate-900/40 border-white/5 shadow-2xl backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <div>
              <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Performance Matrix
              </CardTitle>
              <CardDescription>Consolidated growth data for the current fiscal period</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="h-[400px]">
            <RevenueChart />
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-white/5 shadow-2xl overflow-hidden flex flex-col backdrop-blur-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold text-white">Secure OPS Feed</CardTitle>
            <CardDescription>Real-time encrypted activity logs</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ActivityFeed />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}