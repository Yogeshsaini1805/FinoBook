import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import type { CategoryBreakdown } from '../../types';
import { CATEGORY_META } from '../../types';
import { formatCurrencyCompact, formatCurrency, formatPercent } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface Props { data: CategoryBreakdown[] }

const CustomTooltip: React.FC<{ active?: boolean; payload?: any[] }> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as CategoryBreakdown;
  return (
    <div className="bg-popover border border-border rounded-md p-3 text-xs shadow-md">
      <p className="font-medium text-foreground mb-2">{d.category}</p>
      <div className="space-y-1">
        <div className="flex justify-between gap-6"><span className="text-muted-foreground">Total</span><span className="font-mono font-medium text-foreground">{formatCurrency(d.amount)}</span></div>
        <div className="flex justify-between gap-6"><span className="text-muted-foreground">Share</span><span className="font-mono text-primary">{formatPercent(d.percentage)}</span></div>
        <div className="flex justify-between gap-6"><span className="text-muted-foreground">Count</span><span className="text-muted-foreground">{d.count} txns</span></div>
      </div>
    </div>
  );
};

const TopCategoriesChart: React.FC<Props> = ({ data }) => {
  const top8 = data.slice(0, 8);
  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <CardTitle>Top Spending Categories</CardTitle>
        <p className="text-[11px] text-muted-foreground mt-1">Sorted by total amount across all months</p>
      </CardHeader>
      <CardContent className="pt-0">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart layout="vertical" data={top8} margin={{ top: 0, right: 56, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
            <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={formatCurrencyCompact} />
            <YAxis type="category" dataKey="category" width={108} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted)/0.4)' }} />
            <Bar
              dataKey="amount"
              radius={[0, 3, 3, 0]}
              maxBarSize={16}
              label={{ position: 'right', formatter: (v: unknown) => formatCurrencyCompact(Number(v)), fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
            >
              {top8.map((e) => <Cell key={e.category} fill={CATEGORY_META[e.category].color} opacity={0.8} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default TopCategoriesChart;
