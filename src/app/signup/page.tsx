"use client";

import { useState } from "react";
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldAlert, Loader2, UserPlus, LogIn, ShieldCheck, Info, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { DIVISIONS } from "@/app/lib/mock-data";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [division, setDivision] = useState("bakery");
  const [role, setRole] = useState("admin_staff");
  const [loading, setLoading] = useState(false);
  
  const { auth } = useAuth();
  const { firestore } = useFirestore();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !firestore) {
      toast({ variant: "destructive", title: "System Error", description: "Firebase not initialized. Please refresh." });
      return;
    }
    
    setLoading(true);
    
    try {
      // 1. Create the Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const isBoss = role === 'admin_boss';
      const status = isBoss ? 'active' : 'pending';

      // 2. Create the Firestore Profile
      await setDoc(doc(firestore, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        name: name,
        role: role,
        division: isBoss ? 'global' : division,
        status: status
      });

      // 3. Create Enrollment Request if not Boss
      if (!isBoss) {
        await addDoc(collection(firestore, "enrollmentRequests"), {
          uid: user.uid,
          email: user.email,
          name: name,
          requestedDivision: division,
          requestedRole: role,
          timestamp: serverTimestamp(),
          status: "pending"
        });
        
        // Force sign out to prevent auto-redirect to dashboard for pending users
        await signOut(auth);
        
        toast({ 
          title: "Enrollment Logged", 
          description: "Your request has been sent to the Boss for clearance." 
        });
      } else {
        toast({ 
          title: "Executive Provisioned", 
          description: "Boss account active. You may now enter the hub." 
        });
      }
      
      router.replace("/login");
    } catch (error: any) {
      console.error("Signup error:", error);
      toast({ 
        variant: "destructive", 
        title: "Enrollment Failed", 
        description: error.message || "An unexpected error occurred during enrollment."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden relative font-body">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-2xl shadow-2xl">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="mx-auto bg-primary w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl shadow-primary/30">
              <UserPlus className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-bold tracking-tighter text-white uppercase">Enrollment</CardTitle>
              <CardDescription className="text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
                Request Identity Provisioning
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
               <div className="space-y-2">
                <Input 
                  placeholder="Personnel Name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30 focus:ring-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="email" 
                  placeholder="Internal Email (@orient.com)" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30 focus:ring-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Passphrase" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30 focus:ring-primary"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger className="bg-slate-950 border-white/10 h-12 text-white focus:ring-primary">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-white/10 text-white">
                      <SelectItem value="admin_boss">Boss (CEO)</SelectItem>
                      <SelectItem value="admin_head">HOD</SelectItem>
                      <SelectItem value="admin_staff">Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Select value={division} onValueChange={setDivision} disabled={role === 'admin_boss'}>
                    <SelectTrigger className="bg-slate-950 border-white/10 h-12 text-white focus:ring-primary">
                      <SelectValue placeholder="Division" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-white/10 text-white">
                      {DIVISIONS.map((d) => (
                        <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mb-2">
                <div className="flex gap-2">
                  <Info className="w-4 h-4 text-primary shrink-0" />
                  <p className="text-[10px] text-primary/80 font-bold uppercase tracking-wider leading-relaxed">
                    System Note: Boss accounts auto-activate. Staff/HODs require CEO clearance.
                  </p>
                </div>
              </div>

              <Button type="submit" disabled={loading} className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest text-xs gap-2 transition-all">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    Sign Up
                  </>
                )}
              </Button>
            </form>
            
            <div className="mt-8 text-center border-t border-white/5 pt-6">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                Enrolled already?{" "}
                <Link href="/login" className="text-primary font-bold hover:underline inline-flex items-center gap-1">
                  <LogIn className="w-3 h-3" /> Sign In
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}