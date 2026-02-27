
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser } from "@/firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Loader2, LogIn, ShieldAlert, LogOut, Info } from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useRoles } from "@/context/role-context";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { auth } = useAuth();
  const { user } = useUser();
  const { profile, loading: profileLoading } = useRoles();
  const router = useRouter();

  useEffect(() => {
    if (!profileLoading && user && profile && profile.status === 'active') {
      router.replace("/dashboard");
    }
  }, [user, profile, profileLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Welcome Back", description: "Authenticated successfully." });
    } catch (error: any) {
      let message = "Check your credentials and try again.";
      if (error.code === 'auth/user-not-found') {
        message = "Account not found. Please Sign Up first.";
      } else if (error.code === 'auth/wrong-password') {
        message = "Incorrect passphrase.";
      }
      toast({ 
        variant: "destructive", 
        title: "Access Denied", 
        description: message 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  if (user && profile?.status === 'pending') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden relative font-body">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <Card className="bg-slate-900/40 border-amber-500/20 backdrop-blur-2xl shadow-2xl">
            <CardHeader className="space-y-4 text-center pb-8">
              <div className="mx-auto bg-amber-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl shadow-amber-500/30">
                <ShieldAlert className="w-7 h-7 text-white" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold tracking-tighter text-white uppercase">Access Pending</CardTitle>
                <CardDescription className="text-amber-500 font-bold uppercase tracking-[0.1em] text-[10px]">
                  Enrollment Under Review
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your credentials have been verified, but your division clearance is still awaiting **Boss Authorization**. You will be able to access the dashboard once approved.
              </p>
              <Button onClick={handleSignOut} variant="outline" className="w-full border-white/10 text-xs font-bold uppercase tracking-widest gap-2">
                <LogOut className="w-4 h-4" />
                Return to Login
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 overflow-hidden relative font-body">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-2xl shadow-2xl">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="mx-auto bg-primary w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl shadow-primary/30">
              <LogIn className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-bold tracking-tighter text-white uppercase">Orient</CardTitle>
              <CardDescription className="text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
                Internal Command Portal
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input 
                  type="email" 
                  placeholder="name@orient.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Passphrase" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950 border-white/10 h-12 text-white"
                  required
                />
              </div>
              <Button type="submit" disabled={loading || profileLoading} className="w-full h-12 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs gap-2">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
            
            <div className="pt-4 border-t border-white/5 space-y-4">
              <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="text-[10px] text-muted-foreground leading-relaxed uppercase tracking-wider">
                  <span className="text-white font-bold">Protocol:</span> You must <Link href="/signup" className="text-primary font-bold hover:underline">Sign Up</Link> before attempting to log in. Use the provided test credentials (e.g., boss1@orient.com) to initialize your session.
                </div>
              </div>
              <p className="text-center text-xs text-muted-foreground">
                First time?{" "}
                <Link href="/signup" className="text-primary font-bold hover:underline">
                  Request Enrollment
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
