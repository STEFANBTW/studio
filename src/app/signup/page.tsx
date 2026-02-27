
"use client";

import { useState } from "react";
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldAlert, Loader2, UserPlus, LogIn, ShieldCheck, Info } from "lucide-react";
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
    if (!auth || !firestore) return;
    setLoading(true);
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Logic: Bosses are auto-activated for prototype bootstrapping
      // Staff and HODs require approval
      const isBoss = role === 'admin_boss';
      const status = isBoss ? 'active' : 'pending';

      await setDoc(doc(firestore, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        name: name,
        role: role,
        division: isBoss ? 'global' : division,
        status: status
      });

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
        toast({ 
          title: "Enrollment Requested", 
          description: "Your staff account is pending Boss approval. Redirecting to login." 
        });
      } else {
        toast({ 
          title: "Executive Active", 
          description: "Boss account provisioned. You may now enter the Command Center." 
        });
      }
      
      router.replace("/login");
    } catch (error: any) {
      toast({ 
        variant: "destructive", 
        title: "Enrollment Failed", 
        description: error.message 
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
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-2xl shadow-2xl">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="mx-auto bg-amber-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl shadow-amber-500/30">
              <UserPlus className="w-7 h-7 text-white" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-bold tracking-tighter text-white uppercase">Enrollment</CardTitle>
              <CardDescription className="text-amber-500 font-bold uppercase tracking-[0.2em] text-[10px]">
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
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="email" 
                  placeholder="Internal Email (@orient.com)" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Passphrase" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger className="bg-slate-950 border-white/10 h-12 text-white">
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
                    <SelectTrigger className="bg-slate-950 border-white/10 h-12 text-white">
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
              
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-2">
                <div className="flex gap-2">
                  <Info className="w-4 h-4 text-amber-500 shrink-0" />
                  <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider leading-relaxed">
                    Prototypes Note: Boss accounts are automatically activated. Staff/HODs require Boss approval.
                  </p>
                </div>
              </div>

              <Button type="submit" disabled={loading} className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-white font-bold uppercase tracking-widest text-xs gap-2">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    Complete Enrollment
                  </>
                )}
              </Button>
            </form>
            
            <div className="mt-8 text-center border-t border-white/5 pt-6">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                Registered personnel?{" "}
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
