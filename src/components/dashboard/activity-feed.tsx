
"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, ShoppingCart, UserPlus, AlertCircle, UtensilsCrossed } from "lucide-react";

const activities = [
  { id: 1, type: "order", message: "New Order #1204 - Bakery Division", time: "2 mins ago", icon: ShoppingCart, color: "text-primary" },
  { id: 2, type: "user", message: "New VIP User registered: Alexander R.", time: "15 mins ago", icon: UserPlus, color: "text-accent" },
  { id: 3, type: "dining", message: "Table #12 Reservation: 4 guests", time: "24 mins ago", icon: UtensilsCrossed, color: "text-emerald-500" },
  { id: 4, type: "stock", message: "Low Stock: Premium Artisan Flour", time: "1 hour ago", icon: AlertCircle, color: "text-red-500" },
  { id: 5, type: "order", message: "Order #1198 Delivered - Supermarket", time: "2 hours ago", icon: ShoppingCart, color: "text-primary" },
  { id: 6, type: "user", message: "User #4291 activity flagged for review", time: "3 hours ago", icon: AlertCircle, color: "text-orange-500" },
  { id: 7, type: "order", message: "New Order #1205 - Supermarket Division", time: "4 hours ago", icon: ShoppingCart, color: "text-primary" },
  { id: 8, type: "dining", message: "Special Event Booking: Lounge Area", time: "5 hours ago", icon: UtensilsCrossed, color: "text-emerald-500" },
];

export function ActivityFeed() {
  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-4 p-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-4 group cursor-default">
            <div className={`mt-1 h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center border border-white/5 transition-colors group-hover:bg-slate-700`}>
              <activity.icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm text-slate-200 leading-tight">
                {activity.message}
              </p>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-code">
                  {activity.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
