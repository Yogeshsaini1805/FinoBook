import React from 'react';
import { ShieldCheck, Eye } from 'lucide-react';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '../ui/select';
import { useAuthStore } from '../../store/authStore';

const RoleSwitcher: React.FC = () => {
  const { role } = useAuthStore();

  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-border bg-muted/40 text-xs font-medium text-muted-foreground select-none">
      {role === 'admin'
        ? <ShieldCheck className="w-3 h-3 text-primary" />
        : <Eye className="w-3 h-3" />
      }
      <span className="capitalize">{role}</span>
    </div>
  );
};

export default RoleSwitcher;
