import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';
import type { CategoryBreakdown } from '../../types';
import { CATEGORY_META } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { cn } from '../../lib/utils';

interface Props { data: CategoryBreakdown[] }

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, value, percent } = props;
  return (
    <g>
      <text x={cx} y={cy - 9} textAnchor="middle" fill="hsl(var(--foreground))" fontSize={12} fontWeight={600} fontFamily="Inter">
        {payload.category.length > 14 ? `${payload.category.slice(0, 12)}…` : payload.category}
      </text>
      <text x={cx} y={cy + 8} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize={10} fontFamily="JetBrains Mono, monospace">
        {formatCurrency(value)}
      </text>
      <text x={cx} y={cy + 22} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize={10}>
        {formatPercent(percent * 100)}
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 2} outerRadius={outerRadius + 5} startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 7} outerRadius={outerRadius + 9} startAngle={startAngle} endAngle={endAngle} fill={fill} opacity={0.4} />
    </g>
  );
};

const SpendingPieChart: React.FC<Props> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const top6 = data.slice(0, 6);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle>Spending Breakdown</CardTitle>
        <p className="text-[11px] text-muted-foreground mt-1">Top categories — hover to inspect</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <ResponsiveContainer width={170} height={170}>
              <PieChart>
                <Pie
                  // @ts-expect-error – activeIndex is valid at runtime
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  data={top6}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={68}
                  dataKey="amount"
                  nameKey="category"
                  onMouseEnter={(_: unknown, i: number) => setActiveIndex(i)}
                >
                  {top6.map((entry) => (
                    <Cell key={entry.category} fill={CATEGORY_META[entry.category].color} opacity={0.85} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-0.5 min-w-0">
            {top6.map((entry, i) => {
              const color = CATEGORY_META[entry.category].color;
              return (
                <button
                  key={entry.category}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    'w-full flex items-center gap-2 text-left rounded-md px-2 py-1.5 transition-colors',
                    activeIndex === i ? 'bg-muted' : 'hover:bg-muted/60',
                  )}
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-[11px] text-muted-foreground truncate flex-1 min-w-0">{entry.category}</span>
                  <span className="text-[11px] font-mono font-medium text-foreground shrink-0">{formatCurrency(entry.amount)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpendingPieChart;
