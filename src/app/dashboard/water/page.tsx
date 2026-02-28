"use client";

import { useState } from "react";
import { useRoles, type WaterLog } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { LivePreview } from "@/components/dashboard/live-preview";
import { 
  Droplets, 
  Truck, 
  ShieldCheck, 
  Plus, 
  Eye, 
  Activity, 
  BarChart3,
  FileText
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/hooks/use-toast";

export default function WaterCommandCenter() {
  const { role, waterLogs } = useRoles();
  const [activeTab, setActiveTab] = useState("quality");
  const [selectedLog, setSelectedLog] = useState<WaterLog>(waterLogs[0]);

  const isHOD = role === 'admin_head' || role === 'admin_boss';

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-sky-500/5 border-sky-500/20 text-sky-600 uppercase text-[9px] tracking-widest font-bold px-3">
              Division: Purity & Fleet
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tighter uppercase italic font-headline">Water Command</h1>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">7-Step Purity Audit & Fleet Logistics Node</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Emergency Stop" variant="destructive" />
          <ActionGuard sensitivity="low" actionLabel="Log New Reading" />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        {/* Left: Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] px-4">Modules</p>
          <div className="flex flex-col gap-1">
            {[
              { id: 'quality', label: 'Purity Audit', icon: ShieldCheck },
              { id: 'logistics', label: 'Fleet Hub', icon: Truck },
              { id: 'impact', label: 'Impact CMS', icon: BarChart3 },
            ].map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveTab(module.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === module.id 
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' 
                    : 'text-slate-500 hover:bg-slate-100'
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
            <TabsContent value="quality" className="m-0 flex-1">
              <Card className="border-slate-200 shadow-xl flex flex-col h-full overflow-hidden">
                <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-sky-500" /> Quality Logs
                    </CardTitle>
                    <CardDescription className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Manage 7-step filtration reports</CardDescription>
                  </div>
                  <Button size="sm" variant="outline" className="h-8 text-[9px] font-bold uppercase tracking-widest">
                    <FileText className="w-3.5 h-3.5 mr-2" /> Upload Lab Report
                  </Button>
                </CardHeader>
                <ScrollArea className="flex-1">
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {waterLogs.map(log => (
                      <div 
                        key={log.id} 
                        onClick={() => setSelectedLog(log)}
                        className={`p-6 rounded-2xl border transition-all cursor-pointer ${selectedLog?.id === log.id ? 'bg-sky-500/5 border-sky-500/30' : 'bg-white border-slate-100'}`}
                      >
                        <div className="flex justify-between mb-4">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{log.date}</p>
                          <Badge className="bg-emerald-500/10 text-emerald-600 border-none text-[8px]">{log.status}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[8px] uppercase font-bold text-slate-400">pH</p>
                            <p className="text-lg font-bold font-code">{log.ph}</p>
                          </div>
                          <div>
                            <p className="text-[8px] uppercase font-bold text-slate-400">TDS</p>
                            <p className="text-lg font-bold font-code">{log.tds}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </Card>
            </TabsContent>

            <TabsContent value="logistics" className="m-0 flex-1">
              <Card className="border-slate-200 shadow-xl h-full p-8 text-center space-y-6 flex flex-col justify-center">
                <Truck className="w-12 h-12 text-sky-500 mx-auto" />
                <h3 className="text-2xl font-bold tracking-tighter italic">Fleet Intelligence</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">Real-time driver assignments and zone management will appear here once the fleet initializes.</p>
                <ActionGuard sensitivity="low" actionLabel="Optimize Routes" className="mx-auto" />
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Live Preview */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <Card className="border-slate-200 shadow-xl flex-1 flex flex-col overflow-hidden bg-slate-50/30">
            <CardHeader className="border-b bg-white/80 backdrop-blur-md py-4 px-6 flex flex-row items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-500" />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Purity Preview</h3>
              </div>
              <Badge className="bg-emerald-500 text-white text-[8px] uppercase tracking-widest px-2 font-bold animate-pulse">Verified</Badge>
            </CardHeader>
            <div className="flex-1 overflow-auto p-0">
               <LivePreview 
                item={selectedLog} 
                division="water" 
                isHOD={isHOD}
                onApprove={() => toast({ title: "Report Published", description: "Water purity data is now live." })}
                onReject={() => toast({ variant: "destructive", title: "Flagged", description: "Log report rejected for inaccuracy." })}
               />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
