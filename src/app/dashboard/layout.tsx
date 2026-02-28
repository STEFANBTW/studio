'use client';

import React, { useEffect, useMemo } from "react";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarGroup, 
  SidebarGroupLabel, 
  SidebarTrigger, 
  SidebarInset 
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Inbox, 
  ChefHat, 
  Store, 
  Utensils, 
  Gamepad2, 
  Wine, 
  Droplets, 
  ShieldCheck, 
  LogOut, 
  ChevronRight,
  Globe,
  Users,
  Package,
  Activity,
  Timer,
  ShoppingBasket,
  Palette,
  Wine as WineIcon,
  Calendar,
  Monitor,
  Trophy,
  Zap,
  Sparkles,
  Truck,
  FileText,
  BarChart3,
  Box,
  Cpu,
  ShoppingCart
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRoles, type DivisionId } from "@/context/role-context";
import { Toaster } from "@/components/ui/toaster";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const divisionIcons: Record<string, any> = {
  bakery: ChefHat,
  market: Store,
  dining: Utensils,
  games: Gamepad2,
  lounge: WineIcon,
  water: Droplets,
  global: Globe
};

const divisionModules: Record<string, any[]> = {
  bakery: [
    { id: 'production', label: 'Fermentation', icon: Timer },
    { id: 'catalog', label: 'Bakes Catalog', icon: ShoppingBasket },
    { id: 'configurator', label: 'Cake Config', icon: Palette },
  ],
  dining: [
    { id: 'menu', label: 'Menu Editor', icon: ChefHat },
    { id: 'sommelier', label: 'Wine Vault', icon: WineIcon },
    { id: 'reservations', label: 'Floor Plan', icon: Calendar },
  ],
  games: [
    { id: 'hardware', label: 'Rig Status', icon: Monitor },
    { id: 'tournament', label: 'Tournaments', icon: Trophy },
    { id: 'library', label: 'Game Library', icon: Gamepad2 },
  ],
  lounge: [
    { id: 'lab', label: 'The Lab', icon: Zap },
    { id: 'menu', label: 'Velvet Menu', icon: WineIcon },
    { id: 'bookings', label: 'VIP Bookings', icon: Users },
  ],
  market: [
    { id: 'inventory', label: 'SKU Master', icon: Box },
    { id: 'ai', label: 'AI Analytics', icon: Cpu },
    { id: 'wholesale', label: 'Wholesale', icon: ShoppingCart },
  ],
  water: [
    { id: 'quality', label: 'Purity Audit', icon: ShieldCheck },
    { id: 'logistics', label: 'Fleet Hub', icon: Truck },
    { id: 'impact', label: 'Impact CMS', icon: BarChart3 },
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, setCurrentUser, activeModule, setActiveModule, requests } = useRoles();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  // Automatically select the first module if none is active when viewing a division
  useEffect(() => {
    const parts = pathname.split('/');
    const currentDiv = parts[2];
    if (currentDiv && divisionModules[currentDiv]) {
      if (!activeModule || !divisionModules[currentDiv].find(m => m.id === activeModule)) {
        setActiveModule(divisionModules[currentDiv][0].id);
      }
    }
  }, [pathname, activeModule, setActiveModule]);

  const currentViewingDivision = useMemo(() => {
    const parts = pathname.split('/');
    return parts[2] as string;
  }, [pathname]);

  if (!currentUser) {
    return null;
  }

  const isBoss = currentUser.role === 'admin_boss';

  const pendingCount = requests.filter(r => {
    if (isBoss) return r.status === 'pending';
    if (currentUser.role === 'admin_head') return r.division === currentUser.division && r.status === 'pending';
    return false;
  }).length;

  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/login');
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-white font-body text-slate-900">
        <Sidebar className="border-r border-slate-200 bg-slate-50/50">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg shadow-md shadow-primary/20">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">ORIENT</h1>
                <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] mt-1">Command Center</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4">
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-2">
                {isBoss ? "Global Intelligence" : "Operational Menu"}
              </SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname === '/dashboard'} className="h-10 rounded-lg mb-1 data-[active=true]:bg-primary data-[active=true]:text-white">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3">
                      <LayoutDashboard className="w-4 h-4" />
                      <span className="font-bold text-[10px] uppercase tracking-widest">{isBoss ? "Executive Matrix" : "Dashboard"}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                {(isBoss || currentUser.role === 'admin_head') && (
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dashboard/inbox'} className="h-10 rounded-lg mb-1 data-[active=true]:bg-primary data-[active=true]:text-white">
                      <Link href="/dashboard/inbox" className="flex items-center gap-3 px-3">
                        <Inbox className="w-4 h-4" />
                        <span className="font-bold text-[10px] uppercase tracking-widest">Inbox</span>
                        {pendingCount > 0 && (
                          <Badge className="ml-auto bg-primary-foreground text-primary text-[8px] h-4 min-w-[1rem] px-1 border-none font-bold">
                            {pendingCount}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroup>

            {/* Division-Specific Modules */}
            {currentViewingDivision && divisionModules[currentViewingDivision] && (
              <SidebarGroup className="mt-4">
                <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.3em] text-primary mb-2">
                  Division Modules
                </SidebarGroupLabel>
                <SidebarMenu>
                  {divisionModules[currentViewingDivision].map((module) => (
                    <SidebarMenuItem key={module.id}>
                      <SidebarMenuButton 
                        isActive={activeModule === module.id}
                        onClick={() => setActiveModule(module.id)}
                        className="h-9 rounded-lg mb-0.5 data-[active=true]:bg-primary data-[active=true]:text-white"
                      >
                        <div className="flex items-center gap-3 px-3 w-full">
                          <module.icon className="w-3.5 h-3.5" />
                          <span className="font-bold text-[9px] uppercase tracking-widest truncate">{module.label}</span>
                          {activeModule === module.id && <ChevronRight className="ml-auto w-3 h-3" />}
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            )}

            <SidebarGroup className="mt-4">
              <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-2">
                {isBoss ? "Node Inspection" : "My Division"}
              </SidebarGroupLabel>
              <SidebarMenu>
                {(isBoss ? ['bakery', 'dining', 'games', 'lounge', 'market', 'water'] : [currentUser.division]).map((div) => {
                  const Icon = divisionIcons[div as string];
                  const href = `/dashboard/${div}`;
                  return (
                    <SidebarMenuItem key={div}>
                      <SidebarMenuButton 
                        asChild
                        isActive={pathname === href}
                        className="h-9 rounded-lg mb-0.5 data-[active=true]:bg-slate-200 data-[active=true]:text-slate-900"
                      >
                        <Link href={href} className="flex items-center gap-3 px-3 w-full">
                          <Icon className="w-3.5 h-3.5" />
                          <span className="font-bold text-[9px] uppercase tracking-widest truncate">{div} Division</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>

          <div className="mt-auto p-6 border-t border-slate-200 bg-slate-100/50">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group hover:bg-slate-200/50 p-2 rounded-xl transition-colors">
                  <Avatar className="h-8 w-8 border border-slate-200">
                    <AvatarFallback className="bg-primary text-white font-bold text-[10px]">{currentUser.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-bold text-slate-900 truncate uppercase tracking-tight">{currentUser.name}</span>
                    <span className="text-[8px] text-slate-500 uppercase font-bold tracking-widest truncate">
                      {currentUser.role.split('_')[1]}
                    </span>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white border-slate-200 text-slate-900">
                <DropdownMenuLabel className="text-[10px] uppercase font-bold tracking-widest">Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="text-red-600 focus:bg-red-50 cursor-pointer text-xs uppercase tracking-widest font-bold py-2"
                >
                  <LogOut className="mr-2 h-3.5 w-3.5" /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col bg-white">
          <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 bg-white sticky top-0 z-50 professional-shadow">
            <div className="flex items-center gap-6">
              <SidebarTrigger className="text-slate-400 hover:text-primary transition-colors h-9 w-9 border border-slate-200 rounded-lg" />
              <div className="h-5 w-px bg-slate-200" />
              <div className="min-w-0">
                <h2 className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] leading-none mb-1">Status</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-900 tracking-widest uppercase italic truncate">
                    {isBoss ? "Global Surveillance Active" : `Node: ${currentUser.division.toUpperCase()}`}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-slate-200 text-[8px] tracking-widest uppercase bg-slate-50 px-3 py-1 text-slate-500 font-bold shrink-0">
                Tier 0{isBoss ? '1' : currentUser.role === 'admin_head' ? '2' : '3'}
              </Badge>
            </div>
          </header>

          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </SidebarInset>
        <Toaster />
      </div>
    </SidebarProvider>
  );
}