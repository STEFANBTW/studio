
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
import { ShoppingCart, Zap, Box, Tag, Search, Filter, Cpu, TrendingDown } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const INITIAL_PROPOSALS: Proposal[] = [
  { id: "MP-001", type: "Price", item: "Imported Swiss Chocolate", oldValue: "₦8,500", newValue: "₦9,200", staff: "Staff Sarah", timestamp: "11:00 AM", division: "market" },
  { id: "MP-002", type: "Promo", item: "Bulk Avocado Box", oldValue: "No Deal", newValue: "20% Flash Sale", staff: "Staff Sarah", timestamp: "11:45 AM", division: "market" },
];

export default function MarketCommandCenter() {
  const { role } = useRoles();
  const isHOD = role === 'admin_head' || role === 'admin_boss';
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);

  const handleApprove = (id: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Deal Activated", description: "Market pricing updated globally." });
  };

  const handleDecline = (id: string, reason: string) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    toast({ title: "Adjustment Rejected", description: `Feedback: ${reason}`, variant: "destructive" });
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-sky-500/10 border-sky-500/20 text-sky-400 uppercase text-[9px] tracking-widest font-bold">
              Division: Global Market
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tighter">Market Watch</h1>
          <p className="text-muted-foreground font-medium italic">High-Density SKU Control & AI Tuner</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Audit Supply Chain" variant="outline" />
          <ActionGuard sensitivity="low" actionLabel="Bulk Stock Count" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="inventory" className="w-full">
            <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
              <TabsTrigger value="inventory" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <Box className="w-3.5 h-3.5 mr-2" /> Global SKU Master
              </TabsTrigger>
              <TabsTrigger value="ai" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <Cpu className="w-3.5 h-3.5 mr-2" /> Smart Paste AI
              </TabsTrigger>
              <TabsTrigger value="deals" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-6">
                <Zap className="w-3.5 h-3.5 mr-2" /> Flash Deals
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inventory" className="mt-0">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 flex-1 max-w-xl">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="Search 5,000+ SKUs..." className="pl-10 bg-slate-950 border-white/10" />
                    </div>
                    <Button variant="outline" size="icon" className="border-white/10 bg-white/5">
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-sky-500/10 text-sky-400 border-none px-3 py-1">Imported: 1,242</Badge>
                    <Badge className="bg-emerald-500/10 text-emerald-500 border-none px-3 py-1">Local: 3,890</Badge>
                  </div>
                </div>
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-white/5">
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">SKU</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Brand / Name</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Origin</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Price</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Stock</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Moderation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { sku: 'MKT-IMP-902', name: 'Swiss Dark Chocolate', brand: 'Lindt', origin: 'Imported', price: '₦8,500', stock: 45 },
                      { sku: 'MKT-LOC-402', name: 'Organic Avocado Box', brand: 'Lagos Fresh', origin: 'Local', price: '₦12,000', stock: 12 },
                      { sku: 'MKT-IMP-112', name: 'Premium Olive Oil', brand: 'Borges', origin: 'Imported', price: '₦15,400', stock: 8 },
                    ].map((item) => (
                      <TableRow key={item.sku} className="border-white/5 hover:bg-white/[0.02]">
                        <TableCell className="font-code text-[10px] text-muted-foreground">{item.sku}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-white">{item.name}</span>
                            <span className="text-[9px] text-muted-foreground uppercase">{item.brand}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`text-[8px] tracking-widest ${item.origin === 'Imported' ? 'border-sky-500/30 text-sky-400' : 'border-emerald-500/30 text-emerald-500'}`}>
                            {item.origin}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-code text-xs">₦{item.price}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${item.stock < 15 ? 'text-red-500' : 'text-white'}`}>{item.stock}</span>
                            {item.stock < 15 && <div className="w-1 h-1 rounded-full bg-red-500 animate-ping" />}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <ActionGuard sensitivity="high" actionLabel="Update Index" size="sm" variant="ghost" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="ai">
              <Card className="bg-slate-900/40 border-white/5 p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-sky-400" /> AI Smart Paste Config
                    </h3>
                    <p className="text-xs text-muted-foreground italic">Map customer shopping list keywords to targeted upsells.</p>
                  </div>
                  <ActionGuard sensitivity="high" actionLabel="Deploy AI Rules" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Keyword Triggers</h4>
                    {[
                      { word: 'Milk', upsell: 'Organic Almond Milk' },
                      { word: 'Steak', upsell: 'Aged Ribeye' },
                      { word: 'Snacks', upsell: 'Imported Truffle Chips' },
                    ].map(rule => (
                      <div key={rule.word} className="p-4 bg-slate-950 border border-white/5 rounded-xl flex items-center justify-between group">
                        <span className="text-sm font-bold text-white">{rule.word}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">Suggests:</span>
                          <Badge className="bg-sky-500/20 text-sky-400">{rule.upsell}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-sky-500/5 border border-sky-500/10 rounded-2xl flex flex-col justify-center items-center text-center space-y-4">
                    <Cpu className="w-12 h-12 text-sky-400/50" />
                    <div>
                      <h4 className="text-sm font-bold text-white mb-2">AI Accuracy Rate: 94.2%</h4>
                      <p className="text-xs text-muted-foreground">Smart Paste has converted ₦1.2M in suggestive upsells this week.</p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="deals">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Deal of the Day', item: 'Organic Avocados', discount: 'BOGOF' },
                  { label: 'Flash Sale', item: 'Swiss Chocolate', discount: '20% OFF' },
                  { label: 'Import Special', item: 'Olive Oil', discount: '15% OFF' },
                ].map(deal => (
                  <Card key={deal.item} className="bg-slate-900/40 border-white/5 p-6 hover:border-sky-500/30 transition-all cursor-pointer group">
                    <Badge className="bg-sky-500/20 text-sky-400 mb-4">{deal.label}</Badge>
                    <h4 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">{item.item}</h4>
                    <p className="text-4xl font-bold font-code text-white mt-2">{deal.discount}</p>
                    <ActionGuard sensitivity="high" actionLabel="Kill Switch" size="sm" variant="outline" className="w-full mt-6" />
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card className="bg-sky-500/5 border-sky-500/20 backdrop-blur-xl">
            <CardHeader className="bg-sky-500/10 border-b border-sky-500/20">
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-sky-400">
                <Tag className="w-4 h-4" /> Market Approval Feed
              </CardTitle>
              <CardDescription className="text-sky-400/60 text-[10px] uppercase font-bold tracking-widest">
                {isHOD ? "Sanctioning Staff Changes" : "Staged Proposals"}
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

          <Card className="bg-slate-900/40 border-white/5 p-6 space-y-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50">Logistics Health</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">Cold Chain Integrity</span>
                  <span className="text-emerald-500">Nominal</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[98%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">Import Clearance</span>
                  <span className="text-amber-500">Delayed</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 w-[65%]" />
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/10 text-[10px] font-bold uppercase tracking-widest h-10">
              View Detailed Audit
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
