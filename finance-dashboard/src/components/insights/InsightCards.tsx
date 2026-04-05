import React from 'react';
import type { MonthlySummary, CategoryBreakdown } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { Card, CardContent } from '../ui/card';
import StatDelta from '../common/StatDelta';

interface Props {
  summaries: MonthlySummary[];
  expenseBreakdown: CategoryBreakdown[];
}

const InsightCards: React.FC<Props> = ({ summaries, expenseBreakdown }) => {
  if (summaries.length === 0) return null;

  const latest   = summaries[summaries.length - 1];
  const previous = summaries[summaries.length - 2];

  const topCategory     = expenseBreakdown[0];
  const bestSavingsMonth = [...summaries].sort((a, b) => b.savingsRate - a.savingsRate)[0];
  const avgMonthlyExpense = summaries.reduce((a, s) => a + s.expenses, 0) / summaries.length;
  const incomeGrowth    = previous ? ((latest.income - previous.income) / Math.abs(previous.income)) * 100 : 0;

  const tiles = [
    {
      label: 'Top Expense Category',
      value: topCategory?.category ?? '—',
      sub: topCategory ? `${formatCurrency(topCategory.amount)} · ${formatPercent(topCategory.percentage)} of spend` : '',
      accent: 'hsl(38 92% 50%)',
    },
    {
      label: 'Best Savings Month',
      value: bestSavingsMonth.month,
      sub: `${formatPercent(bestSavingsMonth.savingsRate)} savings rate`,
      accent: 'hsl(142 71% 42%)',
    },
    {
      label: 'Avg Monthly Expenses',
      value: formatCurrency(avgMonthlyExpense),
      sub: `Across ${summaries.length} months`,
      accent: 'hsl(221 83% 53%)',
    },
    {
      label: 'Income This Month',
      value: formatCurrency(latest.income),
      sub: `Net: ${formatCurrency(latest.net)}`,
      accent: previous && latest.income >= previous.income ? 'hsl(142 71% 42%)' : 'hsl(0 72% 51%)',
      delta: previous
        ? { value: `${Math.abs(incomeGrowth).toFixed(1)}%`, direction: incomeGrowth > 0 ? 'up' as const : 'down' as const }
        : undefined,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {tiles.map((t) => (
        <Card key={t.label}>
          <CardContent className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2">{t.label}</p>
            <p className="text-base font-semibold font-mono tabular-nums leading-tight" style={{ color: t.accent }}>{t.value}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <p className="text-[11px] text-muted-foreground">{t.sub}</p>
              {t.delta && (
                <StatDelta value={t.delta.value} direction={t.delta.direction} positiveIsGood />
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default InsightCards;
