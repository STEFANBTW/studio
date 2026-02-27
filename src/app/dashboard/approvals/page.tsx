"use client";

import { useRoles } from "@/context/role-context";
import { MOCK_REQUESTS } from "@/app/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, ShieldAlert, Clock, User } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function ApprovalsPage() {
  const { role, division } = useRoles();

  const isBoss = role === 'admin_boss';
  
  // Filter requests based on role
  const filteredRequests = MOCK_REQUESTS.filter(req => {
    if (isBoss) return req.status === 'pending_admin';
    if (role === 'admin_head') return req.status === 'pending_hod' && req.division === division;
    return false;
  });

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      <motion.div 
        {...fadeInUp}
        className="flex flex-col gap-2"
      >
        <h1 className="text-4xl font-bold text-white tracking-tighter">Approval Center</h1>
        <p className="text-muted-foreground font-medium italic">
          {isBoss ? "Reviewing HOD requests for capital and global policy changes." : `Reviewing Staff requests for ${division} operations.`}
        </p>
      </motion.div>

      <motion.div 
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.3 }}
        className="grid grid-cols-1 gap-4"
      >
        {filteredRequests.length > 0 ? (
          <Card className="bg-slate-900/40 border-white/5 gold-glow overflow-hidden backdrop-blur-md">
            <Table>
              <TableHeader className="bg-slate-950/50">
                <TableRow className="border-white/5">
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Requester</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Action Requested</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Reasoning</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Time</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Decision</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((req) => (
                  <TableRow key={req.id} className="border-white/5 hover:bg-white/[0.02]">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-muted-foreground" />
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-white">{req.requester}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">{req.division}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-white">{req.action}</TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-md">{req.reason}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        {format(new Date(req.timestamp), 'HH:mm')}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:bg-red-500/10 hover:text-red-400">
                          <X className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="h-8 bg-primary text-primary-foreground font-bold text-[10px] uppercase px-4">
                          <Check className="w-3.5 h-3.5 mr-1" /> Approve
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Card className="bg-slate-900/40 border-white/5 p-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center border border-white/5">
              <Check className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Queue Clear</h3>
              <p className="text-sm text-muted-foreground">No pending requests require your authorization at this time.</p>
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
