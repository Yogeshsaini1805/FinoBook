import React, { useMemo, useState } from 'react';
import { Pencil, Check, AlertTriangle } from 'lucide-react';
import type { Category } from '../types';
import { EXPENSE_CATEGORIES, CATEGORY_META } from '../types';
import { useBudgetStore } from '../store/budgetStore';
import { useTransactionStore } from '../store/transactionStore';
import { formatCurrency, formatPercent, getTransactionsInMonth } from '../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/ui/tooltip';
import { cn } from '../lib/utils';

const Budget: React.FC = () => {
  const { budgets, setBudgetLimit } = useBudgetStore();
  const { transactions } = useTransactionStore();

  const latestMonthKey = useMemo(() => {
    const keys = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort();
    return keys[keys.length - 1] ?? '';
  }, [transactions]);

  const monthTxns = useMemo(
    () => getTransactionsInMonth(transactions, latestMonthKey),
    [transactions, latestMonthKey],
  );

  const spent = useMemo(() => {
    const map: Partial<Record<Category, number>> = {};
    for (const t of monthTxns) {
      if (t.type === 'expense') map[t.category] = (map[t.category] ?? 0) + t.amount;
    }
    return map;
  }, [monthTxns]);

  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [draft, setDraft]           = useState('');

  const saveEdit = () => {
    if (editingCat) {
      const v = parseInt(draft, 10);
      if (!isNaN(v) && v > 0) setBudgetLimit(editingCat, v);
    }
    setEditingCat(null);
  };

  const totalBudgeted   = budgets.reduce((a, b) => a + b.limit, 0);
  const totalSpent      = EXPENSE_CATEGORIES.reduce((a, c) => a + (spent[c] ?? 0), 0);
  const overBudgetCount = budgets.filter((b) => (spent[b.category] ?? 0) > b.limit).length;
  const monthLabel      = latestMonthKey
    ? new Date(`${latestMonthKey}-01`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
    : '';

  return (
    <TooltipProvider delayDuration={0}>
      <div className="space-y-4">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Monthly Budget', value: formatCurrency(totalBudgeted), color: 'hsl(221 83% 53%)' },
            { label: 'Total Spent',    value: formatCurrency(totalSpent),    color: totalSpent > totalBudgeted ? 'hsl(0 72% 51%)' : 'hsl(142 71% 42%)' },
            { label: 'Over Budget',    value: `${overBudgetCount} categories`, color: overBudgetCount > 0 ? 'hsl(38 92% 50%)' : 'hsl(142 71% 42%)' },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-1.5">{s.label}</p>
                <p className="text-xl font-semibold font-mono tabular-nums" style={{ color: s.color }}>{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Category Budgets</p>
              {monthLabel && <p className="text-[11px] text-muted-foreground mt-0.5">{monthLabel}</p>}
            </div>
          </div>

          <div className="divide-y divide-border">
            {budgets.map((budget) => {
              const s       = spent[budget.category] ?? 0;
              const pct     = Math.min((s / budget.limit) * 100, 100);
              const isOver  = s > budget.limit;
              const isWarn  = !isOver && pct >= 80;
              const barColor = isOver ? 'bg-destructive' : isWarn ? 'bg-warning' : 'bg-success';
              const isEditing = editingCat === budget.category;

              return (
                <div key={budget.category} className="flex items-center gap-4 px-5 py-3.5 group hover:bg-muted/20 transition-colors">
                  {/* Color dot */}
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: CATEGORY_META[budget.category].color }}
                  />

                  {/* Category + bar */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{budget.category}</span>
                        {isOver && (
                          <Tooltip>
                            <TooltipTrigger>
                              <AlertTriangle className="w-3 h-3 text-warning" />
                            </TooltipTrigger>
                            <TooltipContent>Over budget</TooltipContent>
                          </Tooltip>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums">
                        <span className={cn(isOver ? 'text-destructive' : 'text-muted-foreground')}>
                          {formatCurrency(s)}
                        </span>
                        <span className="text-muted-foreground/40">/</span>
                        {isEditing ? (
                          <div className="flex items-center gap-1">
                            <Input
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                              type="number"
                              min={1}
                              className="w-24 h-6 text-[11px] font-mono py-0 px-2"
                              autoFocus
                            />
                            <Button size="icon-sm" variant="ghost" onClick={saveEdit} className="h-6 w-6">
                              <Check className="w-3 h-3 text-success" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">{formatCurrency(budget.limit)}</span>
                        )}
                      </div>
                    </div>

                    <Progress
                      value={pct}
                      className="h-1"
                      indicatorClassName={barColor}
                    />

                    <div className="flex justify-between mt-1">
                      <span className="text-[10px] text-muted-foreground">{formatPercent(pct)} used</span>
                      <span className={cn('text-[10px] font-medium', isOver ? 'text-destructive' : 'text-muted-foreground')}>
                        {isOver ? `${formatCurrency(s - budget.limit)} over` : `${formatCurrency(budget.limit - s)} remaining`}
                      </span>
                    </div>
                  </div>

                  {/* Edit */}
                  {!isEditing && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => { setEditingCat(budget.category); setDraft(String(budget.limit)); }}
                    >
                      <Pencil className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Budget;
