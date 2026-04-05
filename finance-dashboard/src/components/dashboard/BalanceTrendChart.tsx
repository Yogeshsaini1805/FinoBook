import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { MonthlySummary } from '../../types';
import { formatCurrencyCompact } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface Props { summaries: MonthlySummary[] }

const CustomTooltip: React.FC<{ active?: boolean; payload?: any[]; label?: string }> = ({
  active, payload, label,
}) => {
  if (!active || !payload?.length) return null;
  const income   = payload.find((p) => p.dataKey === 'income')?.value ?? 0;
  const expenses = payload.find((p) => p.dataKey === 'expenses')?.value ?? 0;
  const net      = income - expenses;

  return (
    <div className="bg-popover border border-border rounded-md p-3 text-xs shadow-md min-w-[130px]">
      <p className="text-muted-foreground font-medium mb-2">{label}</p>
      <div className="space-y-1">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Income</span>
          <span className="font-mono font-medium text-success">{formatCurrencyCompact(income)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Expenses</span>
          <span className="font-mono font-medium text-destructive">{formatCurrencyCompact(expenses)}</span>
        </div>
        <div className="flex justify-between gap-4 pt-1.5 border-t border-border mt-1.5">
          <span className="text-foreground font-medium">Net</span>
          <span className={`font-mono font-semibold ${net >= 0 ? 'text-success' : 'text-destructive'}`}>
            {net >= 0 ? '+' : ''}{formatCurrencyCompact(net)}
          </span>
        </div>
      </div>
    </div>
  );
};

const BalanceTrendChart: React.FC<Props> = ({ summaries }) => (
  <Card className="h-full">
    <CardHeader className="pb-4">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle>Balance Trend</CardTitle>
          <p className="text-[11px] text-muted-foreground mt-1">Monthly income vs expenses</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-[2px] bg-success inline-block rounded" />Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-[2px] bg-destructive inline-block rounded" />Expenses
          </span>
        </div>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={summaries} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="hsl(142 71% 42%)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="hsl(142 71% 42%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="hsl(0 72% 51%)" stopOpacity={0.12} />
              <stop offset="95%" stopColor="hsl(0 72% 51%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => v.split(' ')[0]}
          />
          <YAxis
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatCurrencyCompact}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="income"   stroke="hsl(142 71% 42%)" strokeWidth={1.5} fill="url(#incomeGrad)"  dot={false} activeDot={{ r: 3, strokeWidth: 0 }} />
          <Area type="monotone" dataKey="expenses" stroke="hsl(0 72% 51%)"   strokeWidth={1.5} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 3, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default BalanceTrendChart;
