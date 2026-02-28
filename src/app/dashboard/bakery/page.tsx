"use client";

import { useState } from "react";
import { useRoles, type MenuItem } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { LivePreview } from "@/components/dashboard/live-preview";
import { 
  ChefHat, 
  Activity, 
  ShoppingBasket, 
  Plus, 
  Eye, 
  Timer, 
  Palette,
  Layout
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/hooks/use-toast";

export default function BakeryCommandCenter() {
  const { role, diningMenu } = useRoles();
  const [activeTab, setActiveTab] = useState("production");
  const [selectedItem, setSelectedItem] = useState<MenuItem>(diningMenu[0]);

  const isHOD = role === 'admin_head' || role === 'admin_boss';

  return (
    <div className="h-full flex flex-col gap-6 bg-orange-50/20 p-2 rounded-3xl">
      {/* Warm Organic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-orange-100 pb-8 px-6 pt-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-amber-500/10 border-amber-500/20 text-amber-700 uppercase text-[9px] tracking-widest font-bold px-3 italic">
              Golden Crust • Division: Bakery
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tighter uppercase italic font-headline">Bakery Command</h1>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Cold Fermentation Logs & Custom Cake Architect</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Emergency Oven Stop" variant="destructive" />
          <ActionGuard sensitivity="low" actionLabel="Log Fresh Batch" />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0 px-6 pb-6">
        {/* Left: Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] px-4">Modules</p>
          <div className="flex flex-col gap-1">
            {[
              { id: 'production', label: 'Fermentation', icon: Timer },
              { id: 'catalog', label: 'Bakes Catalog', icon: ShoppingBasket },
              { id: 'configurator', label: 'Cake Config', icon: Palette },
            ].map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveTab(module.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === module.id 
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' 
                    : 'text-slate-500 hover:bg-white hover:shadow-sm'
                }`}
              >
                <module.icon className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">{module.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Workspace */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <Tabs value={activeTab} className="w-full flex-1 flex flex-col">
            <TabsContent value="production" className="m-0 flex-1">
              <Card className="border-amber-100 shadow-xl shadow-amber-500/5 h-full flex flex-col bg-white rounded-2xl overflow-hidden">
                <CardHeader className="bg-amber-50/30 border-b border-amber-100">
                  <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-4 h-4 text-amber-600" /> Live Production Tracker
                  </CardTitle>
                  <CardDescription className="text-[9px] uppercase font-bold tracking-widest text-slate-400">48-hour Cold Fermentation Batches</CardDescription>
                </CardHeader>
                <div className="p-8 space-y-8">
                  {[
                    { name: 'Artisan Sourdough', stage: 'Cold Fermentation', progress: 65, time: '14h left' },
                    { name: 'Rustic Baguette', stage: 'Proofing', progress: 85, time: '2h left' },
                    { name: 'Butter Croissants', stage: 'Mixing', progress: 20, time: '22h left' },
                  ].map(batch => (
                    <div key={batch.name} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{batch.name}</h4>
                          <p className="text-[10px] text-amber-600 uppercase font-bold">{batch.stage}</p>
                        </div>
                        <span className="text-[10px] font-code text-slate-400">{batch.time}</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500" style={{ width: `${batch.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="configurator" className="m-0 flex-1">
              <Card className="border-amber-100 h-full p-12 text-center space-y-6 bg-white rounded-2xl">
                <Palette className="w-12 h-12 text-amber-600 mx-auto" />
                <h3 className="text-2xl font-bold tracking-tighter italic font-headline">Custom Cake Lifecycle</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">Review 3D custom cake designs and event specifications from clients before authorizing production.</p>
                <ActionGuard sensitivity="high" actionLabel="Authorize Design Queue" className="mx-auto bg-amber-600 hover:bg-amber-700" />
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Live Preview */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <Card className="border-amber-100 shadow-xl flex-1 flex flex-col overflow-hidden bg-white rounded-2xl">
            <CardHeader className="border-b bg-amber-50/30 py-4 px-6 flex flex-row items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-amber-600" />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Bakes Preview</h3>
              </div>
              <Badge className="bg-amber-600 text-white text-[8px] uppercase tracking-widest px-2 font-bold">Staged</Badge>
            </CardHeader>
            <div className="flex-1 overflow-auto p-0">
               <LivePreview 
                item={selectedItem} 
                division="bakery" 
                isHOD={isHOD}
                onApprove={() => toast({ title: "Bake Published", description: "Item is now live on the catalog." })}
                onReject={() => toast({ variant: "destructive", title: "Recalled", description: "Item draft returned to Staff for adjustment." })}
               />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
