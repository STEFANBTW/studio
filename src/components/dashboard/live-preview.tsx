"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Zap, 
  CheckCircle2, 
  XCircle, 
  Utensils, 
  Trophy, 
  ArrowRight,
  ShieldAlert,
  Layers,
  ShoppingBag
} from "lucide-react";
import { MenuItem, Tournament } from "@/context/role-context";

interface LivePreviewProps {
  item: any;
  division: 'dining' | 'games' | 'bakery' | 'market';
  isHOD: boolean;
  onApprove?: () => void;
  onReject?: () => void;
}

export function LivePreview({ item, division, isHOD, onApprove, onReject }: LivePreviewProps) {
  if (!item) return null;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Visual Header */}
      <div className="aspect-video bg-slate-900 relative overflow-hidden">
        {item.imageUrl ? (
          <img src={item.imageUrl} className="object-cover w-full h-full opacity-60" alt="Preview" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Layers className="w-12 h-12 text-slate-700" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        <div className="absolute bottom-4 left-6">
          <Badge className="bg-primary text-white text-[8px] uppercase tracking-[0.2em] mb-2 font-bold border-none">
            Preview Mode: {item.status?.toUpperCase() || 'STAGED'}
          </Badge>
          <h4 className="text-2xl font-bold text-white tracking-tighter italic font-headline">
            {item.name || item.title}
          </h4>
        </div>
      </div>

      <ScrollArea className="flex-1 p-6">
        <div className="space-y-6">
          {/* Content Specific Rendering */}
          {division === 'dining' && (
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Price Point</p>
                  <p className="text-2xl font-bold text-slate-900 font-code">₦{item.price?.toLocaleString()}</p>
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-emerald-600 border-emerald-500/20 bg-emerald-50/50 px-3">
                  Live on Site
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</p>
                <p className="text-xs text-slate-600 leading-relaxed italic">"{item.description}"</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingredients</p>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients?.map((ing: string) => (
                    <Badge key={ing} variant="secondary" className="bg-slate-100 text-[8px] uppercase font-bold text-slate-600">
                      {ing}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {division === 'games' && (
            <div className="space-y-4">
              <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-primary" />
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">Sanctioned Prize</p>
                </div>
                <p className="text-4xl font-bold text-slate-900 font-code">₦{(item.prizePool / 1000000).toFixed(1)}M</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-slate-100 rounded-xl">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cap</p>
                  <p className="text-sm font-bold text-slate-900">{item.maxParticipants} Pilots</p>
                </div>
                <div className="p-4 border border-slate-100 rounded-xl">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Entry</p>
                  <p className="text-sm font-bold text-slate-900 font-code">₦{item.entryFee?.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Governance Notice */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex gap-3">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed italic">
              Warning: Modifying these fields updates the Global Orient Frontend. Ensure all media complies with Corporate Brand standards.
            </p>
          </div>
        </div>
      </ScrollArea>

      {/* Authority Actions */}
      {isHOD && item.status !== 'live' && (
        <div className="p-6 border-t border-slate-100 bg-white flex items-center gap-3 sticky bottom-0 z-10">
          <Button 
            variant="ghost" 
            className="flex-1 text-red-500 hover:bg-red-50 font-bold uppercase tracking-widest text-[10px] h-11"
            onClick={onReject}
          >
            <XCircle className="w-4 h-4 mr-2" /> Decline
          </Button>
          <Button 
            className="flex-1 bg-primary text-white font-bold uppercase tracking-widest text-[10px] h-11 shadow-lg shadow-primary/20"
            onClick={onApprove}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" /> Approve & Publish
          </Button>
        </div>
      )}

      {!isHOD && item.status !== 'live' && (
        <div className="p-6 border-t border-slate-100 bg-slate-50 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Awaiting HOD Sanction</p>
        </div>
      )}
    </div>
  );
}
