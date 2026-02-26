"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { LayoutDashboard, ShoppingCart, Box, Users, BarChart3, Settings, ShieldCheck, Inbox, Droplets, Utensils, Gamepad2, Wine, ChefHat, Store } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RoleProvider, useRoles } from "@/context/role-context";
import { RoleSwitcher } from "@/components/dashboard/role-switcher";
import { Toaster } from "@/components/ui/toaster";

const divisionIcons: Record<string, any> = {
  bakery: ChefHat,
  dining: Utensils,
  games: Gamepad2,
  lounge: Wine,
  market: Store,
  water: Droplets
};

function SidebarNavigation() {
  const pathname = usePathname();
  const { role, division } = useRoles();

  const isBoss = role === 'admin_boss';

  const navItems = [
    { icon: LayoutDashboard, label: "Mission Control", href: "/dashboard", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Inbox, label: "Approval Center", href: "/dashboard/approvals", roles: ['admin_boss', 'admin_head'], badge: 3 },
    { icon: ShoppingCart, label: "Orders", href: "/dashboard/orders", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Box, label: "Inventory", href: "/dashboard/inventory", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Users, label: "User Relations", href: "/dashboard/users", roles: ['admin_boss', 'admin_head'] },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", roles: ['admin_boss', 'admin_head'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(role));

  return (
    <Sidebar className="border-r border-white/5 shadow-2xl">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <ShieldCheck className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tighter text-white font-headline uppercase">ORIENT</h1>
            <p className="text-[10px] text-primary font-bold uppercase tracking-widest leading-none">
              {role === 'admin_boss' ? 'Mission Control' : `${division} OPS`}
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">Command</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="transition-all duration-200"
                  >
                    <Link href={item.href} className="flex items-center gap-3 px-4 py-2">
                      <item.icon className="w-4 h-4" />
                      <span className="font-medium">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded-full border border-primary/20">{item.badge}</span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isBoss && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">Divisions</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {['bakery', 'dining', 'games', 'lounge', 'market', 'water'].map((div) => {
                  const Icon = divisionIcons[div];
                  return (
                    <SidebarMenuItem key={div}>
                      <SidebarMenuButton asChild tooltip={div}>
                        <Link href={`/dashboard/inventory?division=${div}`} className="flex items-center gap-3 px-4 py-2 capitalize">
                          <Icon className="w-4 h-4" />
                          <span>{div}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background font-body">
          <SidebarNavigation />
          <SidebarInset className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
            <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-slate-950/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="text-muted-foreground hover:text-white transition-colors" />
                <div className="h-4 w-px bg-white/10" />
                <h2 className="text-sm font-semibold text-white/90 uppercase tracking-widest">Command Center</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-white/5">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Secure Channel</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs shadow-lg shadow-primary/20">
                  JD
                </div>
              </div>
            </header>
            <main className="flex-1 p-6 overflow-y-auto overflow-x-hidden">
              {children}
            </main>
            <RoleSwitcher />
            <Toaster />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </RoleProvider>
  );
}