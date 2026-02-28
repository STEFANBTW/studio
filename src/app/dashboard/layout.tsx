'use client';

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
  Settings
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
  lounge: Wine,
  water: Droplets,
  global: Globe
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, setCurrentUser, activeDivisionView, setActiveDivisionView, requests } = useRoles();
  const pathname = usePathname();
  const router = useRouter();

  if (!currentUser) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  const pendingCount = requests.filter(r => {
    if (currentUser.role === 'admin_boss') return r.targetRoleId === 'admin_boss' && r.status === 'pending';
    if (currentUser.role === 'admin_head') return r.targetRoleId === 'admin_head' && r.division === currentUser.division && r.status === 'pending';
    return false;
  }).length;

  const navItems = [
    { icon: LayoutDashboard, label: "Operational Hub", href: "/dashboard", roles: ['admin_boss', 'admin_head', 'admin_staff'] },
    { icon: Inbox, label: "Inbox", href: "/dashboard/inbox", roles: ['admin_boss', 'admin_head'], badge: pendingCount > 0 ? pendingCount : null },
  ];

  const handleLogout = () => {
    setCurrentUser(null);
    router.push('/login');
  };

  const isBoss = currentUser.role === 'admin_boss';

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-white font-body text-slate-900">
        <Sidebar className="border-r border-slate-200 bg-slate-50/50">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg shadow-md shadow-primary/20">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">ORIENT</h1>
                <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] mt-1">Omni Center</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4">
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-2">Navigator</SidebarGroupLabel>
              <SidebarMenu>
                {navItems.filter(item => item.roles.includes(currentUser.role)).map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.href}
                      className="h-10 rounded-lg mb-1 data-[active=true]:bg-primary data-[active=true]:text-white"
                    >
                      <Link href={item.href} className="flex items-center gap-3 px-3">
                        <item.icon className="w-4 h-4" />
                        <span className="font-bold text-[10px] uppercase tracking-widest">{item.label}</span>
                        {item.badge && (
                          <Badge className="ml-auto bg-primary-foreground text-primary text-[8px] h-4 min-w-[1rem] px-1 border-none font-bold">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            {isBoss && (
              <SidebarGroup className="mt-4">
                <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-2 italic">Global Operations</SidebarGroupLabel>
                <SidebarMenu>
                  {(['bakery', 'market', 'dining', 'games', 'lounge', 'water'] as DivisionId[]).map((div) => {
                    const Icon = divisionIcons[div];
                    return (
                      <SidebarMenuItem key={div}>
                        <SidebarMenuButton 
                          onClick={() => setActiveDivisionView(div)}
                          isActive={activeDivisionView === div}
                          className="h-9 rounded-lg mb-0.5 data-[active=true]:bg-primary/10 data-[active=true]:text-primary"
                        >
                          <div className="flex items-center gap-3 px-3 w-full">
                            <Icon className="w-3.5 h-3.5" />
                            <span className="font-bold text-[9px] uppercase tracking-widest">{div} Division</span>
                            {activeDivisionView === div && <ChevronRight className="ml-auto w-3 h-3" />}
                          </div>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            )}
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
                      {currentUser.role.split('_')[1]} • {currentUser.division}
                    </span>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white border-slate-200 text-slate-900">
                <DropdownMenuLabel className="text-[10px] uppercase font-bold tracking-widest">Session Context</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-xs uppercase tracking-widest font-medium py-2">
                  <Settings className="mr-2 h-3.5 w-3.5 text-slate-400" /> System Config
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="text-red-600 focus:bg-red-50 cursor-pointer text-xs uppercase tracking-widest font-bold py-2"
                >
                  <LogOut className="mr-2 h-3.5 w-3.5" /> Terminate Session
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
              <div>
                <h2 className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] leading-none mb-1">Active Context</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-900 tracking-widest uppercase italic">
                    {isBoss ? `Inspecting: ${activeDivisionView.toUpperCase()}` : `Division: ${currentUser.division.toUpperCase()}`}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-slate-200 text-[8px] tracking-widest uppercase bg-slate-50 px-3 py-1 text-slate-500 font-bold">
                Clearance Tier: 0{isBoss ? '1' : currentUser.role === 'admin_head' ? '2' : '3'}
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
