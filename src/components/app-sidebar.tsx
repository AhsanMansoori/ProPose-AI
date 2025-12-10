'use client';

import { memo, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  FolderOpen, 
  Bell, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Proposal Generator', href: '/dashboard/proposals', icon: FileText },
  { name: 'Portfolio Builder', href: '/dashboard/portfolio', icon: Briefcase },
  { name: 'Templates', href: '/dashboard/templates', icon: FolderOpen },
  { name: 'Job Alerts', href: '/dashboard/jobs', icon: Bell },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const NavLink = memo(function NavLink({ 
  item, 
  isActive, 
  collapsed 
}: { 
  item: NavItem; 
  isActive: boolean; 
  collapsed: boolean;
}) {
  const Icon = item.icon;
  
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        collapsed && "justify-center"
      )}
      title={collapsed ? item.name : undefined}
      prefetch={true}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!collapsed && <span>{item.name}</span>}
    </Link>
  );
});

const Logo = memo(function Logo({ collapsed }: { collapsed: boolean }) {
  if (collapsed) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary mx-auto">
        <span className="text-sm font-bold text-primary-foreground">P</span>
      </div>
    );
  }

  return (
    <Link href="/dashboard" className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <span className="text-sm font-bold text-primary-foreground">P</span>
      </div>
      <span className="text-lg font-semibold">Propose AI</span>
    </Link>
  );
});

function AppSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = useCallback(() => {
    setCollapsed(prev => !prev);
  }, []);

  const isActive = useCallback((href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  }, [pathname]);

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <Logo collapsed={collapsed} />
        </div>

        <nav className="flex-1 space-y-1 p-3 overflow-y-auto" role="navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              isActive={isActive(item.href)}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleCollapsed}
            className={cn("w-full", collapsed && "px-0")}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 mr-2" />
                <span>Collapse</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </aside>
  );
}

export default memo(AppSidebar);
