"use client";

import { useState, useMemo } from "react";
import { useRoles, type MenuItem } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { LivePreview } from "@/components/dashboard/live-preview";
import { 
  ChefHat, 
  Wine, 
  Calendar, 
  Search, 
  Plus, 
  Utensils, 
  Truck, 
  Clock, 
  Layers,
  CheckCircle2,
  XCircle,
  Eye
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function DiningCommandCenter() {
  const { role, diningMenu, setDiningMenu, sommelierList } = useRoles();
  const [activeTab, setActiveTab] = useState("menu");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const isHOD = role === 'admin_head' || role === 'admin_boss';

  const filteredMenu = useMemo(() => {
    return diningMenu.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [diningMenu, searchQuery]);

  const handleStageChange = (item: MenuItem) => {
    setEditingItem(item);
    toast({ title: "Draft Mode Active", description: "Modifying item as DRAFT_STAGED. HOD review required for sync." });
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary uppercase text-[9px] tracking-widest font-bold px-3">
              Division: Fine Dining
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tighter uppercase italic font-headline">Dining Command</h1>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Sommelier Vault & Service Logistics Hub</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Kitchen Kill Switch" variant="destructive" />
          <ActionGuard sensitivity="low" actionLabel="Sync Global Menu" />
        </div>
      </div>

      {/* 3-Column Command Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        
        {/* Left: Module Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] px-4">Modules</p>
          <div className="flex flex-col gap-1">
            {[
              { id: 'menu', label: 'Menu Editor', icon: ChefHat },
              { id: 'sommelier', label: 'Wine Vault', icon: Wine },
              { id: 'reservations', label: 'Floor Plan', icon: Calendar },
              { id: 'logistics', label: 'Logistics', icon: Truck },
            ].map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveTab(module.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === module.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <module.icon className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">{module.label}</span>
              </button>
            ))}
          </div>

          <Card className="mt-8 border-slate-100 bg-slate-50/50 p-6">
            <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-4">Capacity Status</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span>Kitchen</span>
                  <span className="text-emerald-500">82%</span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[82%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span>Reservations</span>
                  <span className="text-primary">94%</span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[94%]" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Center: Main Workspace */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <Tabs value={activeTab} className="w-full flex-1 flex flex-col">
            <TabsContent value="menu" className="m-0 flex-1 flex flex-col gap-6">
              <Card className="border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col flex-1 overflow-hidden">
                <CardHeader className="border-b bg-slate-50/50 py-4 px-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                      <ChefHat className="w-4 h-4 text-primary" /> Menu Lifecycle Editor
                    </CardTitle>
                    <CardDescription className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Manage staged items and live dishes</CardDescription>
                  </div>
                  <div className="relative max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <Input 
                      placeholder="Search items..." 
                      className="pl-9 h-9 text-xs border-slate-200"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </CardHeader>
                <ScrollArea className="flex-1 min-h-[400px]">
                  <Table>
                    <TableHeader className="bg-slate-100/50 sticky top-0 z-10">
                      <TableRow className="border-slate-200">
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest py-4">Item Details</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest">Category</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest text-right">Pricing</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest text-right">Moderation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredMenu.map((item) => (
                        <TableRow 
                          key={item.id} 
                          className={`border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${editingItem?.id === item.id ? 'bg-primary/5' : ''}`}
                          onClick={() => setEditingItem(item)}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-slate-200 overflow-hidden relative border border-slate-200">
                                <img src={item.imageUrl} className="object-cover w-full h-full" alt={item.name} />
                                {item.status === 'staged' && (
                                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                    <Clock className="w-4 h-4 text-white" />
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-900">{item.name}</span>
                                <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">{item.status}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[8px] uppercase font-bold border-slate-200 bg-white">
                              {item.category}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="text-xs font-bold text-slate-900 font-code">₦{item.price.toLocaleString()}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <ActionGuard 
                              sensitivity="low" 
                              actionLabel="Stage Edits" 
                              size="sm" 
                              variant="ghost" 
                              onExecute={() => handleStageChange(item)}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </Card>
            </TabsContent>

            <TabsContent value="sommelier" className="m-0">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sommelierList.map(wine => (
                  <Card key={wine.id} className="border-slate-100 professional-shadow hover:border-primary/30 transition-all group">
                    <CardHeader className="flex flex-row items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{wine.name}</h4>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{wine.year} • {wine.region}</p>
                      </div>
                      {wine.isFeatured && <Badge className="bg-primary/10 text-primary border-none text-[8px] uppercase tracking-widest">Featured</Badge>}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-xs text-slate-500 italic">"{wine.notes}"</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div className="flex flex-col">
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Bottle</span>
                          <span className="text-sm font-bold font-code text-slate-900">₦{(wine.priceBottle / 1000).toFixed(0)}k</span>
                        </div>
                        <ActionGuard sensitivity="high" actionLabel="Update Index" size="sm" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reservations" className="m-0 h-full">
              <Card className="border-slate-100 h-full flex flex-col items-center justify-center p-12 text-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tighter italic font-headline">Interactive Floor Plan</h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">Toggle table availability, manage guest flow, and prioritize VIP arrivals in real-time.</p>
                </div>
                <div className="grid grid-cols-4 gap-4 w-full max-w-md">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className={`aspect-square rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:scale-105 ${i === 4 ? 'bg-primary/5 border-primary/20' : 'bg-white border-slate-100'}`}>
                      <span className="text-[10px] font-bold text-slate-900">T-{i}</span>
                      <Badge className={`text-[8px] px-1 border-none ${i === 4 ? 'bg-primary text-white' : 'bg-emerald-500 text-white'}`}>
                        {i === 4 ? 'VIP' : 'AV'}
                      </Badge>
                    </div>
                  ))}
                </div>
                <ActionGuard sensitivity="low" actionLabel="Modify Slot Availability" />
              </Card>
            </TabsContent>

            <TabsContent value="logistics" className="m-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-slate-100 p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">Delivery Gateway</h3>
                    <Switch />
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">Fleet Status</span>
                      <Badge variant="outline" className="text-[9px] uppercase border-emerald-500/20 text-emerald-600">Active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">Est. Arrival</span>
                      <span className="text-sm font-bold font-code text-slate-900">34 MINS</span>
                    </div>
                  </div>
                  <ActionGuard sensitivity="high" actionLabel="Publish Capacity Note" className="w-full" />
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Live Preview Pane */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <Card className="border-slate-200 shadow-xl shadow-slate-200/50 flex-1 flex flex-col overflow-hidden bg-slate-50/30">
            <CardHeader className="border-b bg-white/80 backdrop-blur-md py-4 px-6 flex flex-row items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Live Web Preview</h3>
              </div>
              <Badge className="bg-emerald-500 text-white text-[8px] uppercase tracking-widest px-2 font-bold animate-pulse">Syncing</Badge>
            </CardHeader>
            <div className="flex-1 overflow-auto p-0">
               <LivePreview 
                item={editingItem || diningMenu[0]} 
                division="dining" 
                isHOD={isHOD}
                onApprove={() => toast({ title: "Authorized", description: "Item has been synced to the global live site." })}
                onReject={() => toast({ variant: "destructive", title: "Refused", description: "Item remains in staged status." })}
               />
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
