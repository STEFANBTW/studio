"use client";

import { useState, useMemo } from "react";
import { useRoles } from "@/context/role-context";
import { useCollection, useFirestore } from "@/firebase";
import { doc, updateDoc, collection, query, where } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, X, Clock, User, ShieldAlert, UserPlus } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

export default function ApprovalsPage() {
  const { role, division, profile } = useRoles();
  const { firestore } = useFirestore();

  const isBoss = role === 'admin_boss';
  
  // Real-time Enrollment Requests (Boss Only)
  const enrollmentQuery = useMemo(() => {
    if (!firestore || !isBoss) return null;
    return query(collection(firestore, 'enrollmentRequests'), where('status', '==', 'pending'));
  }, [firestore, isBoss]);
  
  const { data: enrollmentRequests, loading: enrollmentLoading } = useCollection(enrollmentQuery);

  const handleApproveEnrollment = async (reqId: string, uid: string) => {
    if (!firestore) return;
    try {
      await updateDoc(doc(firestore, "enrollmentRequests", reqId), { status: "approved" });
      await updateDoc(doc(firestore, "users", uid), { status: "active" });
      toast({ title: "Clearance Granted", description: "User has been activated." });
    } catch (e) {
      toast({ variant: "destructive", title: "Action Failed", description: "Failed to update clearance." });
    }
  };

  const handleDeclineEnrollment = async (reqId: string, uid: string) => {
    if (!firestore) return;
    try {
      await updateDoc(doc(firestore, "enrollmentRequests", reqId), { status: "rejected" });
      await updateDoc(doc(firestore, "users", uid), { status: "rejected" });
      toast({ title: "Clearance Denied", description: "Enrollment request rejected." });
    } catch (e) {
      toast({ variant: "destructive", title: "Action Failed", description: "Failed to update clearance." });
    }
  };

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      <motion.div {...fadeInUp} className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-white tracking-tighter">Approval Center</h1>
        <p className="text-muted-foreground font-medium italic">
          {isBoss ? "Reviewing global policy changes and staff enrollment." : `Reviewing Staff requests for ${division} operations.`}
        </p>
      </motion.div>

      <Tabs defaultValue="operational" className="w-full">
        <TabsList className="bg-slate-900/50 border border-white/5 p-1 h-12 mb-6">
          <TabsTrigger value="operational" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-8">
            <Clock className="w-3.5 h-3.5 mr-2" /> Operational Queue
          </TabsTrigger>
          {isBoss && (
            <TabsTrigger value="enrollment" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-8">
              <UserPlus className="w-3.5 h-3.5 mr-2" /> Enrollment Requests
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="operational">
          <Card className="bg-slate-900/40 border-white/5 gold-glow p-12 flex flex-col items-center justify-center text-center space-y-4 backdrop-blur-md">
            <div className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center border border-white/5">
              <Check className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Queue Clear</h3>
              <p className="text-sm text-muted-foreground">No pending operational requests require your authorization.</p>
            </div>
          </Card>
        </TabsContent>

        {isBoss && (
          <TabsContent value="enrollment">
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              {enrollmentRequests && enrollmentRequests.length > 0 ? (
                <Card className="bg-slate-900/40 border-white/5 gold-glow overflow-hidden backdrop-blur-md">
                  <Table>
                    <TableHeader className="bg-slate-950/50">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Applicant</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Requested Division</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary">Submitted</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-primary text-right">Clearance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {enrollmentRequests.map((req: any) => (
                        <TableRow key={req.id} className="border-white/5 hover:bg-white/[0.02]">
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-muted-foreground" />
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">{req.name}</span>
                                <span className="text-[10px] text-muted-foreground">{req.email}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px] uppercase border-primary/20 text-primary">
                              {req.requestedDivision}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {req.timestamp?.seconds ? format(new Date(req.timestamp.seconds * 1000), 'MMM d, HH:mm') : 'Recent'}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => handleDeclineEnrollment(req.id, req.uid)}
                                className="h-8 w-8 p-0 text-red-500 hover:bg-red-500/10"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                onClick={() => handleApproveEnrollment(req.id, req.uid)}
                                className="h-8 bg-primary text-primary-foreground font-bold text-[10px] uppercase px-4"
                              >
                                Grant Access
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
                    <UserPlus className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">No Pending Applicants</h3>
                    <p className="text-sm text-muted-foreground">All enrollment requests have been processed.</p>
                  </div>
                </Card>
              )}
            </motion.div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}