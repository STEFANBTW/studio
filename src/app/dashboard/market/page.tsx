"use client";

import { useState } from "react";
import { useRoles, type SKUItem } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { LivePreview } from "@/components/dashboard/live-preview";
import { 
  ShoppingCart, 
  Cpu, 
  Box, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Tag, 
  ArrowUpRight,
  TrendingDown
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/hooks/use-toast";

export default function MarketCommandCenter() {
  const { role, skus } = useRoles();
  const [activeTab, setActiveTab] = useState("inventory");
  const [selectedSKU, setSelectedSKU] = useState<SKUItem>(skus[0]);

  const isHOD = role === 'admin_head' || role === 'admin_boss';

  return (
    <div className="h-full flex flex-col gap-6 bg-slate-50/50 p-2 rounded-3xl">
      {/* Clean Utility Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8 px-6 pt-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge className="bg-slate-900 text-white uppercase text-[8px] tracking-[0.2em] font-bold px-2 rounded-sm">
              Global SKU Master
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight uppercase font-headline">Market Watch</h1>
          <p className="text-slate-400 font-medium uppercase tracking-[0.1em] text-[10px] flex items-center gap-2">
            <Cpu className="w-3 h-3" /> Smart Paste AI Tuner Active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ActionGuard sensitivity="high" actionLabel="Audit Supply Chain" variant="outline" className="border-slate-200 text-slate-600 h-10" />
          <ActionGuard sensitivity="low" actionLabel="Bulk Stock Count" className="bg-slate-900 hover:bg-slate-800 text-white h-10" />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 px-6 pb-6">
        {/* Left: Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col gap-1">
            {[
              { id: 'inventory', label: 'SKU Master', icon: Box },
              { id: 'ai', label: 'AI Analytics', icon: Cpu },
              { id: 'wholesale', label: 'Wholesale', icon: ShoppingCart },
            ].map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveTab(module.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all border ${
                  activeTab === module.id 
                    ? 'bg-white border-slate-200 text-slate-900 shadow-sm font-bold' 
                    : 'text-slate-500 border-transparent hover:bg-slate-100'
                }`}
              >
                <module.icon className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">{module.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Workspace */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <Tabs value={activeTab} className="w-full flex-1 flex flex-col">
            <TabsContent value="inventory" className="m-0 flex-1">
              <Card className="border-slate-200 shadow-sm flex flex-col h-full overflow-hidden bg-white rounded-xl">
                <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <Input placeholder="Search 5,000+ SKUs..." className="pl-9 h-9 text-xs bg-white" />
                  </div>
                  <Button variant="outline" size="sm" className="h-9 border-slate-200 text-[10px] uppercase font-bold">
                    <Filter className="w-3 h-3 mr-2" /> Filter
                  </Button>
                </div>
                <ScrollArea className="flex-1">
                  <Table>
                    <TableHeader className="bg-slate-50 sticky top-0 z-10 border-b">
                      <TableRow>
                        <TableHead className="text-[9px] font-bold uppercase py-4">SKU / Brand</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase text-right">Stock</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase text-right">Price</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {skus.map(sku => (
                        <TableRow 
                          key={sku.id} 
                          className={`hover:bg-slate-50 cursor-pointer ${selectedSKU?.id === sku.id ? 'bg-slate-50' : ''}`}
                          onClick={() => setSelectedSKU(sku)}
                        >
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900">{sku.name}</span>
                              <span className="text-[9px] text-slate-400 uppercase font-bold">{sku.sku} • {sku.brand}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-code text-xs">{sku.stock}</TableCell>
                          <TableCell className="text-right font-code text-xs font-bold">₦{sku.price.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <ActionGuard sensitivity="high" actionLabel="Edit" size="sm" variant="ghost" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </Card>
            </TabsContent>

            <TabsContent value="ai" className="m-0 flex-1">
              <Card className="border-slate-200 shadow-sm p-8 space-y-8 bg-white rounded-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 uppercase">Smart Paste AI Tuner</h3>
                  <Badge className="bg-sky-500/10 text-sky-600 border-none text-[10px]">94.2% Acc.</Badge>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 space-y-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Search Leads</p>
                    {['Milk', 'Ribeye', 'Truffle Chips'].map(word => (
                      <div key={word} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-200">
                        <span className="text-xs font-bold">{word}</span>
                        <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-center items-center text-center space-y-2 border border-dashed rounded-xl">
                    <Cpu className="w-8 h-8 text-slate-300" />
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">No Active Anomalies</p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Live Preview */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <Card className="border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden bg-white rounded-xl">
            <CardHeader className="border-b bg-slate-50/50 py-4 px-6 flex flex-row items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-slate-900" />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900">SKU Auditor</h3>
              </div>
              <Badge className="bg-emerald-500 text-white text-[8px] uppercase tracking-widest px-2 font-bold">Live</Badge>
            </CardHeader>
            <div className="flex-1 overflow-auto p-0">
               <LivePreview 
                item={selectedSKU} 
                division="market" 
                isHOD={isHOD}
                onApprove={() => toast({ title: "POS Synced", description: "Global pricing has been updated." })}
                onReject={() => toast({ variant: "destructive", title: "Flagged", description: "Price adjustment rejected for margin error." })}
               />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
