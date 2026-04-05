import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Props {
  value: string;
  direction: 'up' | 'down' | 'neutral';
  positiveIsGood?: boolean;
  className?: string;
}

const StatDelta: React.FC<Props> = ({ value, direction, positiveIsGood = true, className }) => {
  const isGood    = positiveIsGood ? direction === 'up' : direction === 'down';
  const isNeutral = direction === 'neutral';

  const colorClass = isNeutral
    ? 'text-muted-foreground'
    : isGood
      ? 'text-success'
      : 'text-destructive';

  const Icon = direction === 'up'
    ? TrendingUp
    : direction === 'down'
      ? TrendingDown
      : Minus;

  return (
    <span className={cn('inline-flex items-center gap-0.5 text-[11px] font-medium', colorClass, className)}>
      <Icon className="w-3 h-3" />
      {value}
    </span>
  );
};

export default StatDelta;
