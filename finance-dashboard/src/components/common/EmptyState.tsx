import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Props {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const EmptyState: React.FC<Props> = ({
  title = 'No data found',
  description = 'There are no records matching your criteria.',
  icon,
  action,
  className,
}) => (
  <div className={cn('flex flex-col items-center justify-center py-14 px-6 text-center', className)}>
    <div className="w-12 h-12 rounded-lg border border-border bg-muted flex items-center justify-center mb-4">
      {icon ?? <Inbox className="w-5 h-5 text-muted-foreground" />}
    </div>
    <p className="text-sm font-medium text-foreground mb-1">{title}</p>
    <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export default EmptyState;
