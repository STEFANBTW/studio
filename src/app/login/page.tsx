"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Loader2, LogIn, ShieldAlert, LogOut, Info, AlertCircle, Key } from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useRoles } from "@/context/role-context";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { auth } = useAuth();
  const { user, profile, loading: profileLoading } = useRoles();
  const router = useRouter();

  // Optimized redirection logic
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
      // Feedback is handled by RoleProvider state changes
    } catch (error: any) {
      console.error("Login failed:", error.code);
      let message = "Check your credentials and try again.";
      
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/invalid-credential':
          message = "Personnel not found. Use the 'Sign Up' page to enroll first.";
          break;
        case 'auth/wrong-password':
          message = "Invalid passphrase. Access denied.";
          break;
        case 'auth/too-many-requests':
          message = "Security lockout. Please wait a moment.";
          break;
        default:
          message = "Authentication error. Contact system admin.";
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

  // Improved Access Pending View
  if (user && profile?.status === 'pending') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative font-body">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <Card className="bg-slate-900/40 border-primary/20 backdrop-blur-2xl shadow-2xl">
            <CardHeader className="space-y-4 text-center pb-8">
              <div className="mx-auto bg-primary/20 w-12 h-12 rounded-xl flex items-center justify-center border border-primary/30">
                <ShieldAlert className="w-7 h-7 text-primary" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold tracking-tighter text-white uppercase">Clearance Pending</CardTitle>
                <CardDescription className="text-primary/60 font-bold uppercase tracking-[0.1em] text-[10px]">
                  Executive Review Required
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Identity verified for <span className="text-white font-bold">{user.email}</span>.<br/>Your division clearance is awaiting Boss approval.
              </p>
              <div className="p-4 bg-slate-950/50 border border-white/5 rounded-lg text-left">
                <p className="text-[10px] text-muted-foreground uppercase font-bold mb-2 flex items-center gap-2">
                  <Key className="w-3 h-3 text-primary" /> Verification Steps:
                </p>
                <p className="text-[10px] text-white/80 leading-tight uppercase tracking-widest">
                  1. Log in as a Boss (e.g. boss1@orient.com)<br/>
                  2. Navigate to "Approval Center"<br/>
                  3. Activate your staff credentials
                </p>
              </div>
              <Button onClick={handleSignOut} variant="outline" className="w-full border-white/10 text-xs font-bold uppercase tracking-widest gap-2 h-12 hover:bg-white/5">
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
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative font-body overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-2xl shadow-2xl overflow-hidden">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="mx-auto bg-primary w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl shadow-primary/30">
              <LogIn className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-bold tracking-tighter text-white uppercase">Orient</CardTitle>
              <CardDescription className="text-primary/70 font-bold uppercase tracking-[0.2em] text-[10px]">
                Internal Command Portal
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-[10px] text-primary/80 font-bold uppercase tracking-widest leading-normal">
                  Note: Enroll via the 'Sign Up' page first. All personnel must be provisioned before signing in.
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <Input 
                type="email" 
                placeholder="Personnel Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30 focus:ring-primary"
                required
              />
              <Input 
                type="password" 
                placeholder="Passphrase" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-950 border-white/10 h-12 text-white placeholder:text-muted-foreground/30 focus:ring-primary"
                required
              />
              <Button 
                type="submit" 
                disabled={loading || profileLoading} 
                className="w-full h-12 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs gap-2 transition-all hover:bg-primary/90"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
            
            <div className="pt-6 border-t border-white/5 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                Not provisioned?{" "}
                <Link href="/signup" className="text-primary font-bold hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}