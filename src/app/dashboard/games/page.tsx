"use client";

import { useState } from "react";
import { useRoles, type Tournament, type HardwareRig } from "@/context/role-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ActionGuard } from "@/components/dashboard/action-guard";
import { HardwareMap } from "@/components/dashboard/hardware-map";
import { 
  Gamepad2, 
  Trophy, 
  Monitor, 
  Cpu, 
  Zap, 
  Activity, 
  Search, 
  Plus, 
  ShieldCheck,
  Eye,
  Settings2,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LivePreview } from "@/components/dashboard/live-preview";

export default function GamesCommandCenter() {
  const { role, tournaments, hardwareRigs } = useRoles();
  const [activeTab, setActiveTab] = useState("hardware");
  const [selectedRig, setSelectedRig] = useState<HardwareRig | null>(null);
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(tournaments[0]);

  const isHOD = role === 'admin_head' || role === 'admin_boss';

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary uppercase text-[9px] tracking-widest font-bold px-3">
              Division: Games Arena
            </Badge>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 tracking-tighter uppercase italic font-headline">Arena Command</h1>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">VR Rig Telemetry & Tournament Director Node</p>
        </div>
        <div className="flex items-center gap-3">
          <ActionGuard sensitivity="high" actionLabel="Global Hardware Purge" variant="destructive" />
          <ActionGuard sensitivity="low" actionLabel="Sanction Match Results" />
        </div>
      </div>

      {/* 3-Column Command Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        
        {/* Left: Module Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] px-4">Arena Modules</p>
          <div className="flex flex-col gap-1">
            {[
              { id: 'hardware', label: 'Rig Telemetry', icon: Monitor },
              { id: 'tournament', label: 'Tournament Dir', icon: Trophy },
              { id: 'library', label: 'Experience Lab', icon: Gamepad2 },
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
            <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-4">Grid Vitals</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Active Rigs</span>
                <span className="text-sm font-bold text-slate-900 font-code">12/14</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Network Lat.</span>
                <span className="text-sm font-bold text-emerald-500 font-code">4ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Energy Load</span>
                <span className="text-sm font-bold text-slate-900 font-code">78%</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Center: Main Workspace */}
        <div className="lg:col-span-6 flex flex-col gap-6 min-h-0">
          <Tabs value={activeTab} className="w-full flex-1 flex flex-col">
            <TabsContent value="hardware" className="m-0 flex-1 flex flex-col gap-6">
              <Card className="border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col flex-1 overflow-hidden">
                <CardHeader className="border-b bg-slate-50/50 py-4 px-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-primary" /> Live Hardware Map
                    </CardTitle>
                    <CardDescription className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Real-time rig telemetry and maintenance control</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[8px] bg-white border-slate-200">2 Alerted</Badge>
                  </div>
                </CardHeader>
                <div className="flex-1 p-8">
                  <HardwareMap 
                    rigs={hardwareRigs} 
                    onSelectRig={(rig) => setSelectedRig(rig)}
                    selectedRigId={selectedRig?.id}
                  />
                </div>
                {selectedRig && (
                  <div className="border-t bg-slate-50 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full animate-pulse ${selectedRig.status === 'maintenance' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                      <div>
                        <p className="text-xs font-bold text-slate-900 uppercase tracking-widest">{selectedRig.id} - {selectedRig.type}</p>
                        <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Health Index: {selectedRig.health}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ActionGuard sensitivity="low" actionLabel="Run Diagnostic" variant="outline" size="sm" />
                      <ActionGuard sensitivity="high" actionLabel="Toggle Maintenance" size="sm" />
                    </div>
                  </div>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="tournament" className="m-0 flex-1 flex flex-col gap-6">
              <Card className="border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col flex-1 overflow-hidden">
                <CardHeader className="border-b bg-slate-50/50 py-4 px-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-primary" /> Tournament Lifecycle
                    </CardTitle>
                    <CardDescription className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Manage prize pools and entry registrations</CardDescription>
                  </div>
                  <Button size="sm" variant="outline" className="h-8 text-[9px] font-bold uppercase tracking-widest">
                    <Plus className="w-3.5 h-3.5 mr-2" /> New Sanction
                  </Button>
                </CardHeader>
                <ScrollArea className="flex-1">
                  <Table>
                    <TableHeader className="bg-slate-100/50 sticky top-0 z-10">
                      <TableRow className="border-slate-200">
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest py-4">Tournament</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest text-right">Prize Pool</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest text-right">Registrations</TableHead>
                        <TableHead className="text-[9px] font-bold uppercase tracking-widest text-right">Moderation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tournaments.map((tour) => (
                        <TableRow 
                          key={tour.id} 
                          className={`border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${selectedTournament?.id === tour.id ? 'bg-primary/5' : ''}`}
                          onClick={() => setSelectedTournament(tour)}
                        >
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900">{tour.title}</span>
                              <Badge className={`w-fit text-[8px] uppercase tracking-widest mt-1 border-none ${tour.status === 'live' ? 'bg-emerald-500 text-white' : 'bg-primary/20 text-primary'}`}>
                                {tour.status}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="text-xs font-bold font-code text-slate-900">₦{(tour.prizePool / 1000000).toFixed(1)}M</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="text-xs font-bold text-slate-600 font-code">{tour.currentRegistrations}/{tour.maxParticipants}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <ActionGuard sensitivity="high" actionLabel="Audit Bracket" size="sm" variant="ghost" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </Card>
            </TabsContent>

            <TabsContent value="library" className="m-0 h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Lagos Saber', type: 'VR Rhythm', difficulty: 'Hard', active: 12 },
                  { title: 'Sahara Heat', type: 'VR Racing', difficulty: 'Medium', active: 8 },
                ].map(exp => (
                  <Card key={exp.title} className="border-slate-100 professional-shadow hover:border-primary/20 transition-all group cursor-pointer">
                    <CardHeader>
                      <div className="flex justify-between mb-2">
                        <Badge className="bg-primary/10 text-primary border-none text-[8px] uppercase tracking-widest">{exp.type}</Badge>
                        <Badge variant="outline" className="border-slate-200 text-[8px] uppercase tracking-widest">{exp.difficulty}</Badge>
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors italic font-headline">{exp.title}</h4>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <Activity className="w-4 h-4 text-primary" />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{exp.active} Active Pilots</span>
                      </div>
                      <ActionGuard sensitivity="high" actionLabel="Update Meta" className="w-full mt-6" />
                    </CardContent>
                  </Card>
                ))}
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
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Arena Live State</h3>
              </div>
              <Badge className="bg-emerald-500 text-white text-[8px] uppercase tracking-widest px-2 font-bold animate-pulse">Synced</Badge>
            </CardHeader>
            <div className="flex-1 overflow-auto p-0">
               <LivePreview 
                item={selectedTournament || tournaments[0]} 
                division="games" 
                isHOD={isHOD}
                onApprove={() => toast({ title: "Sanctioned", description: "Tournament is now live for registration." })}
                onReject={() => toast({ variant: "destructive", title: "Flagged", description: "Tournament draft rejected." })}
               />
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
