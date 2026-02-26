
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { DollarSign, ShoppingBag, Users, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    title: "Total Revenue",
    value: "₦12,450,200",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Active Orders",
    value: "142",
    change: "+4",
    icon: ShoppingBag,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Online Users",
    value: "892",
    change: "+42",
    icon: Users,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    title: "Low Stock Alerts",
    value: "12",
    change: "-2",
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
];

export default function OverviewPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Overview</h1>
          <p className="text-muted-foreground mt-1">Real-time performance metrics across all divisions.</p>
        </div>
        <AnomalyDetector 
          metrics={{
            totalRevenue: 12450200,
            activeOrders: 142,
            onlineUsers: 892,
            lowStockAlerts: 12,
            recentActivityFeed: [
              "New Order #9842 from Bakery Division",
              "Table #4 Reservation confirmed for Dining",
              "Inventory Alert: Premium Wine stock below threshold",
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
            <Card className="bg-slate-900/50 border-white/5 shadow-lg shadow-black/20 overflow-hidden relative">
              <div className={`absolute top-0 right-0 p-3 ${stat.bg} rounded-bl-3xl`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{stat.title}</CardDescription>
                <CardTitle className="text-2xl font-bold font-code text-white mt-1">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`bg-transparent text-[10px] border-white/10 ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stat.change}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">vs last 24h</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-slate-900/50 border-white/5 shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <div>
              <CardTitle className="text-lg font-bold text-white">Revenue Performance</CardTitle>
              <CardDescription>Consolidated sales data for the last 7 days</CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-[10px]">Bakery</Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 text-[10px]">Dining</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[350px]">
            <RevenueChart />
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-white/5 shadow-xl overflow-hidden flex flex-col">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold text-white">Live Operations Feed</CardTitle>
            <CardDescription>Real-time system activities and logs</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ActivityFeed />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
