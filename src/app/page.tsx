"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRoles } from '@/context/role-context';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, profile, loading } = useRoles();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push('/login');
    } else if (profile?.status === 'pending') {
      // User is logged in but not approved
      router.push('/login'); 
    } else {
      router.push('/dashboard');
    }
  }, [user, profile, loading, router]);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
}