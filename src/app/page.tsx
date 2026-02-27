"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRoles } from '@/context/role-context';
import { Loader2 } from 'lucide-react';

/**
 * Root Landing Page
 * Handles initial redirection based on authentication and approval status.
 * Defensive rendering ensures it waits for RoleProvider to stabilize.
 */
export default function Home() {
  const { user, profile, loading } = useRoles();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace('/login');
    } else if (profile?.status === 'pending') {
      // Authenticated but not yet approved by a Boss - redirect to login which handles "Pending" status
      router.replace('/login'); 
    } else {
      // Active staff/admin session
      router.replace('/dashboard');
    }
  }, [user, profile, loading, router]);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">
          Authenticating Session...
        </p>
      </div>
    </div>
  );
}
