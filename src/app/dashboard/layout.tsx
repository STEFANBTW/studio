"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { LayoutDashboard, ShoppingCart, Box, Users, BarChart3, ShieldCheck, Inbox, Droplets, Utensils, Gamepad2, Wine, ChefHat, Store, Bell, LogOut, Settings, LogIn } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RoleProvider, useRoles } from "@/context/role-context";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const divisionIcons: Record<string, any> = {
  bakery: ChefHat,
  dining: Utensils,
  games: Gamepad2,
  lounge: Wine,
  market: Store,
  water: Droplets
};

function UserProfileMenu() {
  const { profile, getRoleTitle } = useRoles();
  const { auth } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push("/login");
  };

  if (!profile) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-primary transition-colors">
              {profile.name}
            </span>
            <span className="text-[9px] font-bold text-primary/80 uppercase tracking-widest">
              {getRoleTitle()}
            </span>
          </div>
          <Avatar className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-sm shadow-xl shadow-primary/20 border border-white/10">
            <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-slate-900 border-white/10 text-white">
        <DropdownMenuLabel>Account Context</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/5" />
        <DropdownMenuItem className="focus:bg-white/5 cursor-pointer">
          <Settings className="mr-2 h-4 w-4" />
          <span>Profile Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout} className="focus:bg-red-500/10 text-red-500 cursor-pointer">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Authorize Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SidebarNavigation() {
  const pathname = usePathname();
  const { role, division } = useRoles();

  const isBoss = role === 'admin_boss';

  const allNavItems = [
    { icon: LayoutDashboard, label: "Command Hub", href: "/dashboard", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Inbox, label: "Approvals", href: "/dashboard/approvals", roles: ['admin_boss', 'admin_head'] },
    { icon: ChefHat, label: "Bakery Cmd", href: "/dashboard/bakery", division: "bakery", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Store, label: "Market Cmd", href: "/dashboard/market", division: "market", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Utensils, label: "Dining Cmd", href: "/dashboard/dining", division: "dining", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Gamepad2, label: "Games Cmd", href: "/dashboard/games", division: "games", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Wine, label: "Lounge Cmd", href: "/dashboard/lounge", division: "lounge", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Droplets, label: "Water Cmd", href: "/dashboard/water", division: "water", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Box, label: "Inventory", href: "/dashboard/inventory", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: ShoppingCart, label: "Orders", href: "/dashboard/orders", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Users, label: "Relations", href: "/dashboard/users", roles: ['admin_boss', 'admin_head'] },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", roles: ['admin_boss', 'admin_head'] },
  ];

  const filteredNav = allNavItems.filter(item => {
    const hasRole = item.roles.includes(role);
    if (!hasRole) return false;
    if (role !== 'admin_boss' && item.division && item.division !== division) return false;
    return true;
  });

  return (
    <Sidebar className="border-r border-white/5 shadow-2xl bg-slate-950/80 backdrop-blur-xl">
      <SidebarHeader className="p-8">
        <div className="flex items-center gap-4">
          <div className="bg-primary p-2 rounded-xl shadow-2xl shadow-primary/30">
            <ShieldCheck className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tighter text-white font-headline uppercase leading-none">ORIENT</h1>
            <p className="text-[10px] text-primary font-bold uppercase tracking-[0.2em] mt-1">Internal Ops</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40 mb-2">Command Centers</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="h-11 rounded-lg mb-1 data-[active=true]:bg-primary/10 data-[active=true]:text-primary transition-all duration-300"
                  >
                    <Link href={item.href} className="flex items-center gap-4 px-4 py-2">
                      <item.icon className={`w-4 h-4 ${pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-slate-950 font-body">
          <SidebarNavigation />
          <SidebarInset className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
            <header className="h-20 flex items-center justify-between px-10 border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50">
              <div className="flex items-center gap-6">
                <SidebarTrigger className="text-muted-foreground hover:text-white transition-colors h-10 w-10 border border-white/5 rounded-full" />
                <div className="h-6 w-px bg-white/10" />
                <div className="flex flex-col">
                  <h2 className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-[0.3em] leading-none mb-1 text-white">Status</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white tracking-widest uppercase">System Nominal</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/login" className="flex items-center gap-2 group p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <LogIn className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors hidden md:block">Login Portal</span>
                </Link>
                <div className="h-8 w-px bg-white/10" />
                <div className="relative group cursor-pointer">
                  <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full ring-4 ring-slate-950" />
                </div>
                <div className="h-8 w-px bg-white/10" />
                <UserProfileMenu />
              </div>
            </header>
            <main className="flex-1 p-10 overflow-y-auto overflow-x-hidden relative">
              <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
              {children}
            </main>
            <Toaster />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </RoleProvider>
  );
}