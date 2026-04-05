import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Receipt, BarChart2, Wallet, TrendingUp,
} from 'lucide-react';
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from '../ui/tooltip';
import { cn } from '../../lib/utils';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const NAV: NavItem[] = [
  { label: 'Dashboard',    to: '/',             icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Transactions', to: '/transactions', icon: <Receipt className="w-4 h-4" /> },
  { label: 'Insights',     to: '/insights',     icon: <BarChart2 className="w-4 h-4" /> },
  { label: 'Budget',       to: '/budget',       icon: <Wallet className="w-4 h-4" /> },
];

interface Props {
  collapsed: boolean;
}

const Sidebar: React.FC<Props> = ({ collapsed }) => {
  const { pathname } = useLocation();

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'hidden md:flex flex-col shrink-0 bg-card border-r border-border min-h-screen transition-all duration-300',
          collapsed ? 'w-14' : 'w-52',
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center gap-2.5 border-b border-border h-14 px-4',
          collapsed && 'justify-center px-0',
        )}>
          <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold tracking-tight text-foreground leading-none">FinTrack</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Finance Dashboard</p>
            </div>
          )}
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-2 py-3 space-y-px">
          {NAV.map(({ label, to, icon }) => {
            const isActive = to === '/' ? pathname === '/' : pathname.startsWith(to);

            const linkEl = (
              <NavLink
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                  collapsed && 'justify-center px-0 w-10 h-9 mx-auto',
                )}
              >
                {icon}
                {!collapsed && <span>{label}</span>}
              </NavLink>
            );

            return collapsed ? (
              <Tooltip key={to}>
                <TooltipTrigger asChild>{linkEl}</TooltipTrigger>
                <TooltipContent side="right">{label}</TooltipContent>
              </Tooltip>
            ) : linkEl;
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-border">
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Mock data · Jan–Apr 2026
            </p>
          </div>
        )}
      </aside>
    </TooltipProvider>
  );
};

export default Sidebar;
