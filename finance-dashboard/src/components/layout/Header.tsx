import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PanelLeft, LogOut, Sun, Moon } from 'lucide-react';
import { Button } from '../ui/button';
import RoleSwitcher from '../common/RoleSwitcher';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from '../ui/tooltip';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/':             { title: 'Dashboard',    subtitle: 'Financial overview' },
  '/transactions': { title: 'Transactions', subtitle: 'Ledger and history' },
  '/insights':     { title: 'Insights',     subtitle: 'Analytics and patterns' },
  '/budget':       { title: 'Budget',       subtitle: 'Category limits and tracking' },
};

interface Props {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

const Header: React.FC<Props> = ({ sidebarCollapsed, onToggleSidebar }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const { theme, toggle } = useThemeStore();
  const meta = PAGE_META[pathname] ?? PAGE_META['/'];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <TooltipProvider delayDuration={0}>
      <header className="sticky top-0 z-30 h-14 flex items-center gap-3 border-b border-border bg-background/95 backdrop-blur-sm px-4 md:px-5">
        {/* Sidebar toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onToggleSidebar}
              className="hidden md:inline-flex"
            >
              <PanelLeft className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{sidebarCollapsed ? 'Expand' : 'Collapse'} sidebar</TooltipContent>
        </Tooltip>

        {/* Divider */}
        <div className="hidden md:block w-px h-5 bg-border" />

        {/* Page title */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground leading-none">{meta.title}</p>
          <p className="text-[11px] text-muted-foreground mt-0.5 hidden sm:block">{meta.subtitle}</p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <RoleSwitcher />

          {/* Theme toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" onClick={toggle}>
                {theme === 'dark'
                  ? <Sun className="w-3.5 h-3.5" />
                  : <Moon className="w-3.5 h-3.5" />
                }
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            </TooltipContent>
          </Tooltip>

          {/* Sign out */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" onClick={handleLogout}>
                <LogOut className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Sign out</TooltipContent>
          </Tooltip>
        </div>
      </header>
    </TooltipProvider>
  );
};

export default Header;
