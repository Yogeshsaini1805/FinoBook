import React, { useMemo } from 'react';
import { Landmark, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import SummaryCard from '../components/dashboard/SummaryCard';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import SpendingPieChart from '../components/dashboard/SpendingPieChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import HealthScoreCard from '../components/dashboard/HealthScoreCard';
import { useTransactionStore } from '../store/transactionStore';
import {
  buildMonthlySummaries, buildCategoryBreakdown, computeHealthScore,
  sumByType, getTransactionsInMonth, formatPercent,
} from '../utils/formatters';

const Dashboard: React.FC = () => {
  const { transactions } = useTransactionStore();

  const summaries        = useMemo(() => buildMonthlySummaries(transactions), [transactions]);
  const categoryBreakdown = useMemo(() => buildCategoryBreakdown(transactions, 'expense'), [transactions]);
  const healthScore      = useMemo(() => computeHealthScore(summaries), [summaries]);

  const currentMonthKey = summaries[summaries.length - 1]?.monthKey ?? '';
  const prevMonthKey    = summaries[summaries.length - 2]?.monthKey ?? '';

  const currentTxns = useMemo(() => getTransactionsInMonth(transactions, currentMonthKey), [transactions, currentMonthKey]);
  const prevTxns    = useMemo(() => getTransactionsInMonth(transactions, prevMonthKey), [transactions, prevMonthKey]);

  const currentIncome   = sumByType(currentTxns, 'income');
  const currentExpenses = sumByType(currentTxns, 'expense');
  const prevIncome      = sumByType(prevTxns, 'income');
  const prevExpenses    = sumByType(prevTxns, 'expense');

  const totalBalance     = useMemo(() => summaries.reduce((a, s) => a + s.net, 0), [summaries]);
  const currentSavingsRate = currentIncome > 0 ? ((currentIncome - currentExpenses) / currentIncome) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard label="Total Balance"       value={totalBalance}      icon={Landmark}      accentColor="hsl(221 83% 53%)" />
        <SummaryCard label="This Month Income"   value={currentIncome}     previousValue={prevIncome}    icon={TrendingUp}    accentColor="hsl(142 71% 42%)" positiveIsGood />
        <SummaryCard label="This Month Expenses" value={currentExpenses}   previousValue={prevExpenses}  icon={TrendingDown}  accentColor="hsl(0 72% 51%)"   positiveIsGood={false} />
        <SummaryCard
          label="Savings Rate"
          value={currentSavingsRate}
          icon={PiggyBank}
          accentColor="hsl(38 92% 50%)"
          formatFn={(v) => formatPercent(v)}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceTrendChart summaries={summaries} />
        </div>
        <HealthScoreCard score={healthScore} />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SpendingPieChart data={categoryBreakdown} />
        </div>
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
};

export default Dashboard;
