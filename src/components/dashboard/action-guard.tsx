
"use client";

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
  onExecute?: () => void;
  onSuccess?: () => void;
}

export function ActionGuard({ 
  sensitivity = 'low', 
  actionLabel, 
  onExecute, 
  onSuccess,
  children,
  className,
  ...props 
}: ActionGuardProps) {
  const { role, canExecute } = useRoles();
  const [status, setStatus] = useState<'idle' | 'requesting' | 'completed'>('idle');

  const handleAction = async () => {
    const hasPermission = canExecute(sensitivity);

    if (hasPermission) {
      setStatus('requesting');
      // Simulate network delay for "Decision feel"
      await new Promise(r => setTimeout(r, 800));
      
      if (onExecute) onExecute();
      
      toast({
        title: "Authority Verified",
        description: `Action executed successfully: ${actionLabel}`,
      });
      
      setStatus('completed');
      if (onSuccess) onSuccess();
      
      setTimeout(() => setStatus('idle'), 3000);
    } else {
      setStatus('requesting');
      await new Promise(r => setTimeout(r, 1200));
      
      toast({
        title: "Request Routed",
        description: `Your request for "${actionLabel}" has been sent to your Department Head. Status: PENDING`,
      });
      
      setStatus('completed');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const hasPermission = canExecute(sensitivity);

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
                ? "bg-slate-800 text-primary border border-primary/20 hover:bg-primary/5 shadow-none" 
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20",
              status === 'completed' && "bg-emerald-500 text-white hover:bg-emerald-500",
              className
            )}
          >
            {status === 'requesting' ? (
              <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
            ) : status === 'completed' ? (
              <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
            ) : !hasPermission ? (
              <Send className="w-3.5 h-3.5 mr-2" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 mr-2" />
            )}
            
            {status === 'requesting' ? "Processing..." : 
             status === 'completed' ? (hasPermission ? "Executed" : "Requested") : 
             !hasPermission ? `Request: ${actionLabel}` : children || actionLabel}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="bg-slate-900 border-white/10 text-[10px] font-medium p-2">
          {hasPermission 
            ? "You have full authorization to execute this action instantly." 
            : "Requires HOD approval. A request log will be created in the Department Inbox."}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
