'use client';

import React, { useState } from 'react';
import { useRoles } from '@/context/role-context';
import { Button, ButtonProps } from '@/components/ui/button';
import { Send, CheckCircle2, ShieldAlert, Loader2, Info } from 'lucide-react';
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

  const handleAction = async () => {
    if (!currentUser) return;
    
    const hasPermission = canExecuteLocally(sensitivity);

    setStatus('processing');
    await new Promise(r => setTimeout(r, 800));

    if (hasPermission) {
      if (onExecute) onExecute();
      toast({
        title: "Authority Verified",
        description: `Action executed: ${actionLabel}`,
      });
      setStatus('completed');
    } else {
      // Create request based on hierarchy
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
        description: `A request for "${actionLabel}" has been sent to the ${targetRole.replace('admin_', '')}.`,
      });
      setStatus('completed');
    }
    
    setTimeout(() => setStatus('idle'), 3000);
  };

  const hasPermission = canExecuteLocally(sensitivity);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            {...props} 
            disabled={status !== 'idle' || props.disabled}
            onClick={handleAction}
            className={cn(
              "font-bold uppercase tracking-widest text-[10px] h-9 px-4 transition-all duration-300",
              !hasPermission 
                ? "bg-slate-800 text-primary border border-primary/20 hover:bg-primary/5" 
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20",
              status === 'completed' && "bg-emerald-500 text-white",
              className
            )}
          >
            {status === 'processing' ? (
              <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
            ) : status === 'completed' ? (
              <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
            ) : !hasPermission ? (
              <Send className="w-3.5 h-3.5 mr-2" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 mr-2" />
            )}
            
            {status === 'processing' ? "Authorizing..." : 
             status === 'completed' ? (hasPermission ? "Executed" : "Proposed") : 
             !hasPermission ? `Propose: ${actionLabel}` : children || actionLabel}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="bg-slate-900 border-white/10 text-[10px] font-medium p-2">
          {hasPermission 
            ? "Your security tier allows for instant execution of this node." 
            : `Insufficient clearance. Will route to ${currentUser?.role === 'admin_staff' ? 'Admin Head' : 'Global CEO'}.`}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
