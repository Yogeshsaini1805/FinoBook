// ─── Role ────────────────────────────────────────────────────────────────────

export type Role = 'admin' | 'viewer';

// ─── Transaction ─────────────────────────────────────────────────────────────

export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Investment Returns'
  | 'Rental Income'
  | 'Bonus'
  | 'Food & Dining'
  | 'Transport'
  | 'Entertainment'
  | 'Utilities'
  | 'Shopping'
  | 'Healthcare'
  | 'Education'
  | 'Personal Care'
  | 'Investments'
  | 'Rent'
  | 'Insurance'
  | 'Subscriptions'
  | 'Miscellaneous';

export const INCOME_CATEGORIES: Category[] = [
  'Salary',
  'Freelance',
  'Investment Returns',
  'Rental Income',
  'Bonus',
];

export const EXPENSE_CATEGORIES: Category[] = [
  'Food & Dining',
  'Transport',
  'Entertainment',
  'Utilities',
  'Shopping',
  'Healthcare',
  'Education',
  'Personal Care',
  'Investments',
  'Rent',
  'Insurance',
  'Subscriptions',
  'Miscellaneous',
];

export const ALL_CATEGORIES: Category[] = [
  ...INCOME_CATEGORIES,
  ...EXPENSE_CATEGORIES,
];

export interface Transaction {
  id: string;
  date: string;          // ISO date string  e.g. "2026-01-15"
  description: string;
  category: Category;
  type: TransactionType;
  amount: number;        // in INR (always positive)
  isRecurring: boolean;
  tags: string[];
}

// ─── Budget ──────────────────────────────────────────────────────────────────

export interface Budget {
  category: Category;
  limit: number;         // monthly limit in INR
}

// ─── Filters ─────────────────────────────────────────────────────────────────

export type SortField = keyof Pick<Transaction, 'date' | 'amount' | 'category' | 'type'>;
export type SortDir = 'asc' | 'desc';

export interface Filters {
  search: string;
  categories: Category[];
  type: TransactionType | 'all';
  dateFrom: string;
  dateTo: string;
}

// ─── Derived / Computed ──────────────────────────────────────────────────────

export interface MonthlySummary {
  month: string;        // e.g. "Jan 2026"
  monthKey: string;     // e.g. "2026-01"
  income: number;
  expenses: number;
  net: number;
  savingsRate: number;  // percentage 0–100
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;
  count: number;
}

export interface InsightStat {
  label: string;
  value: string;
  subtext?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

// ─── Category Meta ───────────────────────────────────────────────────────────

export interface CategoryMeta {
  color: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Salary:               { color: '#10B981' },
  Freelance:            { color: '#34D399' },
  'Investment Returns': { color: '#6EE7B7' },
  'Rental Income':      { color: '#A7F3D0' },
  Bonus:                { color: '#059669' },
  'Food & Dining':      { color: '#F59E0B' },
  Transport:            { color: '#3B82F6' },
  Entertainment:        { color: '#8B5CF6' },
  Utilities:            { color: '#0EA5E9' },
  Shopping:             { color: '#EC4899' },
  Healthcare:           { color: '#EF4444' },
  Education:            { color: '#14B8A6' },
  'Personal Care':      { color: '#A78BFA' },
  Investments:          { color: '#6366F1' },
  Rent:                 { color: '#F43F5E' },
  Insurance:            { color: '#64748B' },
  Subscriptions:        { color: '#7C3AED' },
  Miscellaneous:        { color: '#94A3B8' },
};
