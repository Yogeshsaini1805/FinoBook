import React from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface Props { score: number }

const getLabel = (s: number) => {
  if (s >= 80) return { text: 'Excellent', color: 'hsl(142 71% 42%)' };
  if (s >= 65) return { text: 'Good',      color: 'hsl(142 60% 50%)' };
  if (s >= 50) return { text: 'Fair',      color: 'hsl(38 92% 50%)' };
  if (s >= 35) return { text: 'Weak',      color: 'hsl(20 80% 50%)' };
  return              { text: 'Poor',      color: 'hsl(0 72% 51%)' };
};

const HealthScoreCard: React.FC<Props> = ({ score }) => {
  const { text, color } = getLabel(score);
  const data = [{ value: score, fill: color }, { value: 100 - score, fill: 'hsl(var(--border))' }];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle>Financial Health</CardTitle>
        <p className="text-[11px] text-muted-foreground mt-1">Savings rate · stability · income</p>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center pt-0 gap-2">
        <div className="relative">
          <ResponsiveContainer width={120} height={120}>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius={38}
              outerRadius={52}
              barSize={9}
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar dataKey="value" cornerRadius={4} background={{ fill: 'hsl(var(--border))' }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold font-mono tabular-nums" style={{ color }}>
              {score}
            </span>
            <span className="text-[9px] text-muted-foreground">/100</span>
          </div>
        </div>
        <span
          className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {text}
        </span>
      </CardContent>
    </Card>
  );
};

export default HealthScoreCard;
