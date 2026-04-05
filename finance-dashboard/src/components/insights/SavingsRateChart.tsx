import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { MonthlySummary } from '../../types';
import { formatPercent } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface Props { summaries: MonthlySummary[] }

const CustomTooltip: React.FC<{ active?: boolean; payload?: any[]; label?: string }> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value as number;
  const color = val >= 20 ? 'hsl(142 71% 42%)' : val >= 0 ? 'hsl(38 92% 50%)' : 'hsl(0 72% 51%)';
  return (
    <div className="bg-popover border border-border rounded-md p-3 text-xs shadow-md">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="font-mono font-semibold" style={{ color }}>{formatPercent(val)} savings rate</p>
    </div>
  );
};

const SavingsRateChart: React.FC<Props> = ({ summaries }) => (
  <Card>
    <CardHeader className="pb-4">
      <CardTitle>Savings Rate Trend</CardTitle>
      <p className="text-[11px] text-muted-foreground mt-1">Monthly savings as % of income — 20% is the target baseline</p>
    </CardHeader>
    <CardContent className="pt-0">
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={summaries} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v.split(' ')[0]} />
          <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={20} stroke="hsl(38 92% 50%)" strokeDasharray="4 4" strokeOpacity={0.5} label={{ value: '20%', fill: 'hsl(38 92% 50%)', fontSize: 10, position: 'insideTopRight' }} />
          <Line type="monotone" dataKey="savingsRate" stroke="hsl(221 83% 53%)" strokeWidth={2} dot={{ fill: 'hsl(221 83% 53%)', r: 3, strokeWidth: 0 }} activeDot={{ r: 4, strokeWidth: 0 }} />
        </LineChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default SavingsRateChart;
