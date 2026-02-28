
'use client';

import React, { useState } from 'react';
import { useRoles } from '@/context/role-context';
import { Button, ButtonProps } from '@/components/ui/button';
import { Send, CheckCircle2, ShieldAlert, Loader2, Zap } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

interface ActionGuardProps extends ButtonProps {
  sensitivity?: 'low' | 'high';
  actionLabel: string;
  description?: string;
  onExecute?: () => void;
  oldValue?: string;
  newValue?: string;
}

export function ActionGuard({ 
  sensitivity = 'low', 
  actionLabel, 
  description = "Standard operational adjustment",
  onExecute, 
  oldValue,
  newValue,
  children,
  className,
  ...props 
}: ActionGuardProps) {
  const { currentUser, canExecuteLocally, createRequest } = useRoles();
  const [status, setStatus] = useState<'idle' | 'processing' | 'completed'>('idle');

  const isBoss = currentUser?.role === 'admin_boss';
  const hasPermission = canExecuteLocally(sensitivity);

  const handleAction = async () => {
    if (!currentUser) return;
    
    setStatus('processing');
    await new Promise(r => setTimeout(r, 600));

    if (hasPermission || isBoss) {
      if (onExecute) onExecute();
      toast({
        title: isBoss ? "God Mode Override" : "Authority Verified",
        description: `${actionLabel} executed successfully.`,
      });
      setStatus('completed');
    } else {
      const targetRole = currentUser.role === 'admin_staff' ? 'admin_head' : 'admin_boss';
      
      createRequest({
        requesterId: currentUser.id,
        requesterName: currentUser.name,
        targetRoleId: targetRole,
        division: currentUser.division,
        actionLabel,
        description,
        oldValue,
        newValue
      });

      toast({
        title: "Proposal Routed",
        description: `Request for "${actionLabel}" sent to the ${targetRole.replace('admin_', '')}.`,
      });
      setStatus('completed');
    }
    
    setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            {...props} 
            disabled={status !== 'idle' || props.disabled}
            onClick={handleAction}
            className={cn(
              "font-bold uppercase tracking-widest text-[10px] h-9 px-4 transition-all duration-200 professional-shadow",
              isBoss 
                ? "bg-slate-900 text-primary border border-primary/20 hover:bg-slate-800"
                : !hasPermission 
                ? "bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200" 
                : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20",
              status === 'completed' && "bg-emerald-500 text-white",
              className
            )}
          >
            {status === 'processing' ? (
              <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
            ) : status === 'completed' ? (
              <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
            ) : isBoss ? (
              <Zap className="w-3.5 h-3.5 mr-2 text-primary" />
            ) : !hasPermission ? (
              <Send className="w-3.5 h-3.5 mr-2" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 mr-2" />
            )}
            
            {status === 'processing' ? "Working..." : 
             status === 'completed' ? (hasPermission || isBoss ? "Executed" : "Proposed") : 
             isBoss ? `Override: ${actionLabel}` :
             !hasPermission ? `Propose: ${actionLabel}` : children || actionLabel}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="bg-slate-900 border-white/10 text-[10px] font-medium p-2 text-white">
          {isBoss 
            ? "Executive bypass active. No proposal required."
            : hasPermission 
            ? "Your tier allows for instant execution." 
            : `Insufficient clearance. Will route to ${currentUser?.role === 'admin_staff' ? 'Head' : 'CEO'}.`}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
