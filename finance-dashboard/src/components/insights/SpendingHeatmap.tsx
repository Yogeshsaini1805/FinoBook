import React, { useMemo } from 'react';
import { eachDayOfInterval, format, parseISO, startOfMonth, endOfMonth, getDay } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import type { Transaction } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface Props {
  transactions: Transaction[];
  monthKey: string;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const getColor = (amount: number, max: number): string => {
  if (amount === 0) return 'hsl(var(--muted))';
  const t = amount / max;
  if (t < 0.25) return 'hsl(221 83% 25%)';
  if (t < 0.5)  return 'hsl(221 83% 38%)';
  if (t < 0.75) return 'hsl(221 83% 48%)';
  return 'hsl(221 83% 58%)';
};

const SpendingHeatmap: React.FC<Props> = ({ transactions, monthKey }) => {
  const { days, maxAmount } = useMemo(() => {
    const start = startOfMonth(parseISO(`${monthKey}-01`));
    const end   = endOfMonth(parseISO(`${monthKey}-01`));
    const totals: Record<string, number> = {};

    for (const t of transactions) {
      if (t.type === 'expense' && t.date.startsWith(monthKey)) {
        totals[t.date] = (totals[t.date] ?? 0) + t.amount;
      }
    }

    const days = eachDayOfInterval({ start, end }).map((d) => {
      const dateStr = format(d, 'yyyy-MM-dd');
      return { date: dateStr, label: format(d, 'd'), dayOfWeek: getDay(d), amount: totals[dateStr] ?? 0 };
    });

    return { days, maxAmount: Math.max(...days.map((d) => d.amount), 1) };
  }, [transactions, monthKey]);

  const startPad  = days[0]?.dayOfWeek ?? 0;
  const paddedDays = [...Array(startPad).fill(null), ...days];

  return (
    <TooltipProvider delayDuration={0}>
      <div>
        <div className="grid grid-cols-7 gap-1 mb-1.5">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-[9px] font-medium text-muted-foreground">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {paddedDays.map((day, i) => {
            if (!day) return <div key={`pad-${i}`} />;
            return (
              <Tooltip key={day.date}>
                <TooltipTrigger asChild>
                  <div
                    className="aspect-square rounded-[3px] flex items-center justify-center cursor-default transition-all hover:scale-110 hover:ring-1 hover:ring-primary/30"
                    style={{ backgroundColor: getColor(day.amount, maxAmount) }}
                  >
                    <span className="text-[8px] font-medium text-white/50">{day.label}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-medium">{format(parseISO(day.date), 'dd MMM yyyy')}</p>
                  <p className="text-muted-foreground text-[10px]">
                    {day.amount > 0 ? formatCurrency(day.amount) : 'No expenses'}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
        <div className="flex items-center gap-1 mt-3 justify-end">
          <span className="text-[9px] text-muted-foreground">Less</span>
          {['hsl(var(--muted))', 'hsl(221 83% 25%)', 'hsl(221 83% 38%)', 'hsl(221 83% 48%)', 'hsl(221 83% 58%)'].map((c) => (
            <span key={c} className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: c }} />
          ))}
          <span className="text-[9px] text-muted-foreground">More</span>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default SpendingHeatmap;
