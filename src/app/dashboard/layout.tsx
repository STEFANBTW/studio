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
  SidebarGroupContent, 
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
  Globe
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
      <div className="flex min-h-screen w-full bg-slate-950 font-body text-slate-50">
        <Sidebar className="border-r border-white/5 bg-slate-950/80 backdrop-blur-xl">
          <SidebarHeader className="p-8">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-2.5 rounded-xl shadow-2xl shadow-primary/30">
                <ShieldCheck className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tighter uppercase font-headline italic leading-none">ORIENT</h1>
                <p className="text-[9px] text-primary font-bold uppercase tracking-[0.3em] mt-1 italic">Omni Center</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4">
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40 mb-2">Navigator</SidebarGroupLabel>
              <SidebarMenu>
                {navItems.filter(item => item.roles.includes(currentUser.role)).map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.href}
                      className="h-11 rounded-xl mb-1 data-[active=true]:bg-primary/10 data-[active=true]:text-primary"
                    >
                      <Link href={item.href} className="flex items-center gap-4 px-4">
                        <item.icon className="w-4 h-4" />
                        <span className="font-bold text-[10px] uppercase tracking-widest">{item.label}</span>
                        {item.badge && (
                          <Badge className="ml-auto bg-primary text-primary-foreground text-[8px] h-4 min-w-[1rem] px-1">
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
                <SidebarGroupLabel className="px-4 text-[9px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40 mb-2 italic">Global Operations</SidebarGroupLabel>
                <SidebarMenu>
                  {(['bakery', 'market', 'dining', 'games', 'lounge', 'water'] as DivisionId[]).map((div) => {
                    const Icon = divisionIcons[div];
                    return (
                      <SidebarMenuItem key={div}>
                        <SidebarMenuButton 
                          onClick={() => setActiveDivisionView(div)}
                          isActive={activeDivisionView === div}
                          className="h-10 rounded-xl mb-1 data-[active=true]:bg-accent/10 data-[active=true]:text-accent"
                        >
                          <div className="flex items-center gap-4 px-4 w-full">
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

          <div className="mt-auto p-8 border-t border-white/5 bg-slate-950/40">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <Avatar className="h-9 w-9 border border-white/10 ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">{currentUser.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-white truncate uppercase tracking-tight">{currentUser.name}</span>
                    <span className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest truncate italic">
                      {currentUser.role.replace('admin_', '')} • {currentUser.division}
                    </span>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-slate-900 border-white/10 text-white">
                <DropdownMenuLabel className="text-[10px] uppercase font-bold tracking-widest">Account Context</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5" />
                <DropdownMenuItem className="focus:bg-white/5 cursor-pointer text-xs uppercase tracking-widest font-medium py-3">
                  System Logs
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="focus:bg-red-500/10 text-red-500 cursor-pointer text-xs uppercase tracking-widest font-bold py-3"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Terminate Session
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col bg-slate-950 min-h-screen overflow-hidden">
          <header className="h-20 flex items-center justify-between px-10 border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-6">
              <SidebarTrigger className="text-muted-foreground hover:text-white transition-colors h-10 w-10 border border-white/5 rounded-xl" />
              <div className="h-6 w-px bg-white/10" />
              <div>
                <h2 className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-[0.3em] leading-none mb-1">Contextual Feed</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white tracking-widest uppercase italic">
                    {isBoss ? `Infiltrating Division: ${activeDivisionView.toUpperCase()}` : `Division: ${currentUser.division.toUpperCase()}`}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-white/10 text-[9px] tracking-widest uppercase bg-white/5 px-3 py-1 text-slate-400">
                Security Tier: 0{isBoss ? '1' : currentUser.role === 'admin_head' ? '2' : '3'}
              </Badge>
            </div>
          </header>

          <main className="flex-1 p-10 overflow-y-auto relative">
             {/* Dynamic background effect */}
            <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-10 ${
              isBoss ? 'bg-primary/5' : 'bg-accent/5'
            }`} />
            {children}
          </main>
        </SidebarInset>
        <Toaster />
      </div>
    </SidebarProvider>
  );
}
