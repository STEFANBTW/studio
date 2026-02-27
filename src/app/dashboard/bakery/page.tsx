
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
import { ChefHat, ShoppingBasket, Palette, Layout, Search, Image as ImageIcon, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "BP-001", type: "Price", item: "Raspberry Velvet Cake", oldValue: "₦45,000", newValue: "₦48,500", staff: "Staff Elena", timestamp: "12:30 PM", division: "bakery" },
  { id: "BP-002", type: "Metadata", item: "Artisan Sourdough", oldValue: "Daily Selection", newValue: "Weekly Special", staff: "Staff Ahmed", timestamp: "01:15 PM", division: "bakery" },
];

export default function BakeryCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Proposal Published", description: "The changes are now live on the global site." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Proposal Rejected", description: `Feedback sent: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary uppercase text-[9px] tracking-widest font-bold">
              Division: Bakery
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Command Center</h1>
          <p className="text-muted-foreground font-medium italic">Global Bakery CMS & Approval Workflow</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Live Preview Site" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Submit New Proposal" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="inventory" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="inventory" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <ShoppingBasket className="w-3.5 h-3.5 mr-2" /> Product Catalog
              </TabsTrigger>
              <TabsTrigger value="cms" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Layout className="w-3.5 h-3.5 mr-2" /> Content CMS
              </TabsTrigger>
              <TabsTrigger value="architect" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest">
                <Palette className="w-3.5 h-3.5 mr-2" /> The Architect
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inventory" className="mt-0">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div className="relative max-w-sm flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search catalog..." className="pl-10 bg-slate-950 border-white/10" />
                  </div>
                  <Button variant="outline" size="sm" className="bg-white/5 border-white/10 text-[10px] font-bold uppercase tracking-widest">
                    <Plus className="w-3.5 h-3.5 mr-2" /> New SKU
                  </Button>
                </div>
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-white/5 hover:bg-transparent">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Item</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Price</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Stock</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Status</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {['Raspberry Velvet Cake', 'Artisan Sourdough', 'Butter Croissant'].map((name) => (
                      <TableRow key={name} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-bold text-white">{name}</TableCell>
                        <TableCell className="font-code text-xs">₦45,000</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-none">In Stock</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-slate-800 text-[9px] uppercase">Live</Badge>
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

            <TabsContent value="cms">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-900/40 border-white/5 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Hero Section</h3>
                  <div className="aspect-video bg-slate-950 rounded-lg border border-white/10 flex items-center justify-center group cursor-pointer overflow-hidden relative">
                    <img 
                      src="https://picsum.photos/seed/bakery1/800/450" 
                      className="object-cover w-full h-full opacity-40 group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/60">
                      <ImageIcon className="w-8 h-8 text-primary mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Change Media</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Input placeholder="Main Title" defaultValue="The Art of Baking" className="bg-slate-950 border-white/10" />
                    <Input placeholder="Subtitle" defaultValue="Premium artisan pastries delivered to your doorstep" className="bg-slate-950 border-white/10" />
                    <ActionGuard sensitivity="high" actionLabel="Submit Section Draft" className="w-full" />
                  </div>
                </Card>
                <Card className="bg-slate-900/40 border-white/5 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Promotions Engine</h3>
                  <div className="space-y-3">
                    {['20% Off Weekend Special', 'Free Delivery over ₦50k'].map((promo) => (
                      <div key={promo} className="p-3 bg-slate-950 border border-white/5 rounded-lg flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{promo}</span>
                        <Badge className="bg-emerald-500/20 text-emerald-500">Active</Badge>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full border-dashed border-white/10 bg-transparent text-muted-foreground hover:text-white hover:bg-white/5">
                      <Plus className="w-4 h-4 mr-2" /> Draft New Banner
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="architect">
              <Card className="bg-slate-900/40 border-white/5 p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white tracking-tighter">Cake Configurator Settings</h3>
                  <ActionGuard sensitivity="high" actionLabel="Update Multipliers" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest">Base Flavors</h4>
                    {['Red Velvet', 'Vanilla Bean', 'Chocolate Ganache'].map(f => (
                      <div key={f} className="flex items-center justify-between p-3 bg-slate-950 rounded-md border border-white/5">
                        <span className="text-xs text-white">{f}</span>
                        <span className="text-xs font-code text-primary">x1.25</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest">Premium Fillings</h4>
                    {['Raspberry Coulis', 'Salted Caramel', 'Lemon Curd'].map(f => (
                      <div key={f} className="flex items-center justify-between p-3 bg-slate-950 rounded-md border border-white/5">
                        <span className="text-xs text-white">{f}</span>
                        <span className="text-xs font-code text-primary">+₦5,000</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card className="bg-primary/5 border-primary/20 backdrop-blur-xl overflow-hidden">
            <CardHeader className="bg-primary/10 border-b border-primary/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
                <ChefHat className="w-4 h-4" /> Approval Command Hub
              </CardTitle>
              <CardDescription className="text-primary/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Reviewing Staff Proposals" : "Your Pending Proposals"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {isHOD ? (
                <ApprovalQueue 
                  proposals={proposals} 
                  onApprove={handleApprove} 
                  onDecline={handleDecline} 
                />
              ) : (
                <div className="space-y-4">
                  {proposals.filter(p => p.staff === 'Staff Ahmed' || p.staff === 'Staff Elena').map(p => (
                    <div key={p.id} className="p-4 bg-slate-900/50 border border-white/5 rounded-lg">
                      <div className="flex justify-between mb-2">
                        <span className="text-xs font-bold text-white">{p.item}</span>
                        <Badge variant="outline" className="text-[8px] border-amber-500/50 text-amber-500">AWAITING REVIEW</Badge>
                      </div>
                      <p className="text-[10px] text-muted-foreground italic">Submitted by you at {p.timestamp}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-slate-900/40 border-white/5 p-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 mb-6">Market Intel</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Flour Index</span>
                <span className="text-red-500 font-bold">+12% surge</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Custom Cake Demand</span>
                <span className="text-emerald-500 font-bold">+45% YoY</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Wholesale Pipeline</span>
                <span className="text-primary font-bold">12 active leads</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
