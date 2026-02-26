"use client";

import React from 'react';
import { useRoles } from '@/context/role-context';
import { Button, ButtonProps } from '@/components/ui/button';
import { Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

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
  ...props 
}: ActionGuardProps) {
  const { role, canExecute } = useRoles();

  const handleAction = () => {
    if (canExecute(sensitivity)) {
      if (onExecute) onExecute();
      toast({
        title: "Action Executed",
        description: `Successfully completed: ${actionLabel}`,
      });
      if (onSuccess) onSuccess();
    } else {
      toast({
        title: "Request Sent",
        description: `Your request for "${actionLabel}" has been sent to your HOD for approval.`,
      });
    }
  };

  const needsApproval = !canExecute(sensitivity);

  return (
    <Button 
      {...props} 
      onClick={handleAction}
      className={cn(
        props.className,
        needsApproval ? "border-primary text-primary hover:bg-primary/10" : "bg-primary text-primary-foreground"
      )}
      variant={needsApproval ? "outline" : "default"}
    >
      {needsApproval ? <Send className="w-4 h-4 mr-2" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
      {needsApproval ? `Request: ${actionLabel}` : children || actionLabel}
    </Button>
  );
}

import { cn } from '@/lib/utils';