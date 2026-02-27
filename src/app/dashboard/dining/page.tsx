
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
import { Utensils, Wine, Clock, Users, Search, Plus, ChefHat, GlassWater } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "DP-001", type: "Price", item: "Chateau Margaux 2015", oldValue: "₦850,000", newValue: "₦925,000", staff: "Staff Michael", timestamp: "09:45 AM", division: "dining" },
  { id: "DP-002", type: "Metadata", item: "Chef's Tasting Menu", oldValue: "Summer Edition", newValue: "Noir Experience", staff: "Staff Michael", timestamp: "10:30 AM", division: "dining" },
];

export default function DiningCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Menu Synced", description: "The live digital menu has been updated." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Proposal Rejected", description: `HOD Feedback: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400 uppercase text-[9px] tracking-widest font-bold">
              Division: Fine Dining
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Dining Command</h1>
          <p className="text-muted-foreground font-medium italic">Sommelier Vault & Service Logistics</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Audit Wine Inventory" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Block VIP Tables" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="menu" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="menu" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <ChefHat className="w-3.5 h-3.5 mr-2" /> Menu Editor
              </TabsTrigger>
              <TabsTrigger value="sommelier" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Wine className="w-3.5 h-3.5 mr-2" /> Sommelier Vault
              </TabsTrigger>
              <TabsTrigger value="reservations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Users className="w-3.5 h-3.5 mr-2" /> Floor Plan
              </TabsTrigger>
            </TabsList>

            <TabsContent value="menu" className="mt-0">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div className="relative max-w-sm flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search dishes..." className="pl-10 bg-slate-950 border-white/10" />
                  </div>
                  <Button variant="outline" size="sm" className="bg-white/5 border-white/10 text-[10px] font-bold uppercase tracking-widest">
                    <Plus className="w-3.5 h-3.5 mr-2" /> New Dish
                  </Button>
                </div>
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-white/5">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Dish Name</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Category</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Price</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Availability</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: 'Pounded Yam & Egusi', cat: 'Traditional', price: '₦12,500', status: 'Available' },
                      { name: "Chef's Tasting Menu", cat: 'Continental', price: '₦85,000', status: 'Special' },
                      { name: 'Grilled Sea Bass', cat: 'Continental', price: '₦18,900', status: 'Sold Out' },
                    ].map((item) => (
                      <TableRow key={item.name} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-bold text-white">{item.name}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{item.cat}</TableCell>
                        <TableCell className="font-code text-xs">₦{item.price}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`text-[8px] ${item.status === 'Sold Out' ? 'text-red-500 border-red-500/20' : 'text-emerald-500 border-emerald-500/20'}`}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <ActionGuard sensitivity="high" actionLabel="Edit" size="sm" variant="ghost" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="sommelier">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: 'Chateau Margaux', year: 2015, region: 'Bordeaux', stock: 2, price: '₦850k' },
                  { name: 'Dom Perignon', year: 2012, region: 'Champagne', stock: 8, price: '₦250k' },
                ].map(wine => (
                  <Card key={wine.name} className="bg-slate-900/40 border-white/5 p-6 space-y-4 hover:border-primary/20 transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-white">{wine.name}</h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">{wine.year} • {wine.region}</p>
                      </div>
                      <Badge className="bg-primary/20 text-primary border-none">{wine.stock} left</Badge>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <span className="text-xl font-code font-bold text-white">{wine.price}</span>
                      <ActionGuard sensitivity="high" actionLabel="Request Price Update" size="sm" />
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reservations">
              <Card className="bg-slate-900/40 border-white/5 p-8 flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Interactive Floor Plan</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mt-2">Assign guests to tables, manage turnover, and prioritize VIP arrivals in real-time.</p>
                </div>
                <div className="grid grid-cols-4 gap-4 w-full max-w-md">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className={`aspect-square rounded-xl border border-white/10 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:scale-105 ${i === 4 ? 'bg-primary/20 border-primary/40' : 'bg-slate-950 hover:border-primary/20'}`}>
                      <span className="text-[10px] font-bold text-white">T-{i}</span>
                      <Badge className={`text-[8px] h-3 px-1 border-none ${i === 4 ? 'bg-primary text-primary-foreground' : 'bg-emerald-500/20 text-emerald-500'}`}>
                        {i === 4 ? 'VIP' : 'AV'}
                      </Badge>
                    </div>
                  ))}
                </div>
                <ActionGuard sensitivity="low" actionLabel="Confirm Reservation Flow" />
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card className="bg-emerald-500/5 border-emerald-500/20 backdrop-blur-xl">
            <CardHeader className="bg-emerald-500/10 border-b border-emerald-500/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-emerald-400">
                <Utensils className="w-4 h-4" /> Approval Hub
              </CardTitle>
              <CardDescription className="text-emerald-400/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Sanctioning Menu Changes" : "Your Drafted Updates"}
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

          <Card className="bg-slate-900/40 border-white/5 p-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 mb-6">Service Health</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Avg. Ticket Time</p>
                  <p className="text-xl font-code font-bold text-white">18.4m</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <Users className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Occupancy</p>
                  <p className="text-xl font-code font-bold text-white">82%</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-6 border-white/10 text-[10px] font-bold uppercase tracking-widest h-10">
              Go To KDS View
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
