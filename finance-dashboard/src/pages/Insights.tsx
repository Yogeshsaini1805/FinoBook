import React, { useMemo, useState } from 'react';
import InsightCards from '../components/insights/InsightCards';
import MonthlyBarChart from '../components/insights/MonthlyBarChart';
import TopCategoriesChart from '../components/insights/TopCategoriesChart';
import SavingsRateChart from '../components/insights/SavingsRateChart';
import SpendingHeatmap from '../components/insights/SpendingHeatmap';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useTransactionStore } from '../store/transactionStore';
import { buildMonthlySummaries, buildCategoryBreakdown } from '../utils/formatters';

const Insights: React.FC = () => {
  const { transactions } = useTransactionStore();

  const summaries        = useMemo(() => buildMonthlySummaries(transactions), [transactions]);
  const expenseBreakdown = useMemo(() => buildCategoryBreakdown(transactions, 'expense'), [transactions]);

  const monthKeys = useMemo(
    () => [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort(),
    [transactions],
  );
  const [selectedMonth, setSelectedMonth] = useState(monthKeys[monthKeys.length - 1] ?? '');

  const monthLabel = (mk: string) =>
    new Date(`${mk}-01`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-4">
      <InsightCards summaries={summaries} expenseBreakdown={expenseBreakdown} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MonthlyBarChart summaries={summaries} />
        <TopCategoriesChart data={expenseBreakdown} />
      </div>

      <SavingsRateChart summaries={summaries} />

      {/* Heatmap */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Daily Spending Heatmap</CardTitle>
              <p className="text-[11px] text-muted-foreground mt-1">
                Expense intensity by day — darker = higher spend
              </p>
            </div>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {monthKeys.map((mk) => (
                  <SelectItem key={mk} value={mk}>{monthLabel(mk)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <SpendingHeatmap transactions={transactions} monthKey={selectedMonth} />
        </CardContent>
      </Card>
    </div>
  );
};

export default Insights;
