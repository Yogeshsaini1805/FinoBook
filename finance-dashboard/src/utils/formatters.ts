import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import type { Transaction, MonthlySummary, CategoryBreakdown, Category } from '../types';

// ─── Currency ─────────────────────────────────────────────────────────────────

const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatCurrency = (amount: number): string => INR.format(amount);

export const formatCurrencyCompact = (amount: number): string => {
  if (amount >= 1_00_000) return `₹${(amount / 1_00_000).toFixed(1)}L`;
  if (amount >= 1_000) return `₹${(amount / 1_000).toFixed(1)}K`;
  return `₹${amount}`;
};

// ─── Dates ────────────────────────────────────────────────────────────────────

export const formatDate = (dateStr: string): string =>
  format(parseISO(dateStr), 'dd MMM yyyy');

export const formatDateShort = (dateStr: string): string =>
  format(parseISO(dateStr), 'dd MMM');

export const formatMonthYear = (dateStr: string): string =>
  format(parseISO(dateStr), 'MMM yyyy');

export const formatMonthKey = (dateStr: string): string =>
  format(parseISO(dateStr), 'yyyy-MM');

export const getMonthLabel = (monthKey: string): string =>
  format(parseISO(`${monthKey}-01`), 'MMM yy');

// ─── Numbers ──────────────────────────────────────────────────────────────────

export const formatPercent = (value: number, decimals = 1): string =>
  `${value >= 0 ? '' : ''}${value.toFixed(decimals)}%`;

export const formatDelta = (current: number, previous: number): string => {
  if (previous === 0) return '+0%';
  const delta = ((current - previous) / Math.abs(previous)) * 100;
  return `${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%`;
};

export const getDeltaDirection = (current: number, previous: number): 'up' | 'down' | 'neutral' => {
  if (current > previous) return 'up';
  if (current < previous) return 'down';
  return 'neutral';
};

// ─── Aggregations ─────────────────────────────────────────────────────────────

export const sumByType = (
  transactions: Transaction[],
  type: 'income' | 'expense',
): number =>
  transactions
    .filter((t) => t.type === type)
    .reduce((acc, t) => acc + t.amount, 0);

export const getTransactionsInMonth = (
  transactions: Transaction[],
  monthKey: string,
): Transaction[] => {
  const start = startOfMonth(parseISO(`${monthKey}-01`));
  const end = endOfMonth(parseISO(`${monthKey}-01`));
  return transactions.filter((t) =>
    isWithinInterval(parseISO(t.date), { start, end }),
  );
};

export const buildMonthlySummaries = (transactions: Transaction[]): MonthlySummary[] => {
  const monthKeys = [...new Set(transactions.map((t) => formatMonthKey(t.date)))].sort();

  return monthKeys.map((monthKey) => {
    const monthly = getTransactionsInMonth(transactions, monthKey);
    const income = sumByType(monthly, 'income');
    const expenses = sumByType(monthly, 'expense');
    const net = income - expenses;
    const savingsRate = income > 0 ? (net / income) * 100 : 0;

    return {
      month: format(parseISO(`${monthKey}-01`), 'MMM yyyy'),
      monthKey,
      income,
      expenses,
      net,
      savingsRate,
    };
  });
};

export const buildCategoryBreakdown = (
  transactions: Transaction[],
  type: 'expense' | 'income' = 'expense',
): CategoryBreakdown[] => {
  const filtered = transactions.filter((t) => t.type === type);
  const total = filtered.reduce((acc, t) => acc + t.amount, 0);

  const grouped: Record<string, { amount: number; count: number }> = {};

  for (const t of filtered) {
    if (!grouped[t.category]) grouped[t.category] = { amount: 0, count: 0 };
    grouped[t.category].amount += t.amount;
    grouped[t.category].count += 1;
  }

  return Object.entries(grouped)
    .map(([category, { amount, count }]) => ({
      category: category as Category,
      amount,
      count,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
};

// ─── Financial Health Score (0–100) ──────────────────────────────────────────
// Composed of: savings rate (40pts), expense diversity (20pts),
// income stability (20pts), budget adherence (20pts — not used here, baseline)

export const computeHealthScore = (summaries: MonthlySummary[]): number => {
  if (summaries.length === 0) return 0;

  const latest = summaries[summaries.length - 1];

  // Savings rate component (40 pts): 30%+ savings = full score
  const savingsScore = Math.min(40, (latest.savingsRate / 30) * 40);

  // Net positive months component (30 pts)
  const positiveMonths = summaries.filter((s) => s.net > 0).length;
  const stabilityScore = (positiveMonths / summaries.length) * 30;

  // Income growth component (30 pts)
  const avgIncome =
    summaries.reduce((a, s) => a + s.income, 0) / summaries.length;
  const incomeScore = avgIncome > 80_000 ? 30 : (avgIncome / 80_000) * 30;

  return Math.round(savingsScore + stabilityScore + incomeScore);
};
