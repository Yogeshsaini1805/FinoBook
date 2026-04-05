import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { MonthlySummary } from '../../types';
import { formatCurrencyCompact } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface Props { summaries: MonthlySummary[] }

const CustomTooltip: React.FC<{ active?: boolean; payload?: any[]; label?: string }> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border border-border rounded-md p-3 text-xs shadow-md min-w-[140px]">
      <p className="text-muted-foreground font-medium mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex justify-between gap-6 mb-1">
          <span className="text-muted-foreground capitalize">{p.dataKey}</span>
          <span className="font-mono font-medium" style={{ color: p.fill }}>{formatCurrencyCompact(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

const MonthlyBarChart: React.FC<Props> = ({ summaries }) => (
  <Card className="h-full">
    <CardHeader className="pb-4">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle>Monthly Comparison</CardTitle>
          <p className="text-[11px] text-muted-foreground mt-1">Income · Expenses · Net per month</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          {[['Income', 'hsl(142 71% 42%)'], ['Expenses', 'hsl(0 72% 51%)'], ['Net', 'hsl(221 83% 53%)']].map(([l, c]) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className="w-2 h-[2px] rounded inline-block" style={{ backgroundColor: c }} />{l}
            </span>
          ))}
        </div>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={summaries} margin={{ top: 4, right: 4, left: -12, bottom: 0 }} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v.split(' ')[0]} />
          <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatCurrencyCompact} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted)/0.4)' }} />
          <Bar dataKey="income"   fill="hsl(142 71% 42%)" radius={[3, 3, 0, 0]} maxBarSize={32} opacity={0.85} />
          <Bar dataKey="expenses" fill="hsl(0 72% 51%)"   radius={[3, 3, 0, 0]} maxBarSize={32} opacity={0.85} />
          <Bar dataKey="net"      fill="hsl(221 83% 53%)" radius={[3, 3, 0, 0]} maxBarSize={32} opacity={0.85} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default MonthlyBarChart;
