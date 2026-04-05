import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import StatDelta from '../common/StatDelta';
import { formatCurrency } from '../../utils/formatters';
import { cn } from '../../lib/utils';

interface Props {
  label: string;
  value: number;
  previousValue?: number;
  icon: LucideIcon;
  accentColor: string;
  formatFn?: (v: number) => string;
  positiveIsGood?: boolean;
}

const SummaryCard: React.FC<Props> = ({
  label,
  value,
  previousValue,
  icon: Icon,
  accentColor,
  formatFn = formatCurrency,
  positiveIsGood = true,
}) => {
  const hasDelta  = previousValue !== undefined && previousValue > 0;
  const delta     = hasDelta ? ((value - previousValue) / Math.abs(previousValue)) * 100 : 0;
  const direction = hasDelta
    ? value > previousValue ? 'up' : value < previousValue ? 'down' : 'neutral'
    : 'neutral';

  return (
    <Card className="hover:border-border/80 transition-colors">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {label}
          </p>
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <Icon className="w-3.5 h-3.5" style={{ color: accentColor }} />
          </div>
        </div>

        <p className="text-2xl font-semibold font-mono tabular-nums tracking-tight text-foreground">
          {formatFn(value)}
        </p>

        {hasDelta && (
          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-border">
            <StatDelta
              value={`${direction === 'up' ? '+' : ''}${delta.toFixed(1)}%`}
              direction={direction}
              positiveIsGood={positiveIsGood}
            />
            <span className="text-[10px] text-muted-foreground">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
