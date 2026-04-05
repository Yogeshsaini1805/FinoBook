import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Budget, Category } from '../types';
import { DEFAULT_BUDGETS } from '../data/mockData';

interface BudgetState {
  budgets: Budget[];
  setBudgetLimit: (category: Category, limit: number) => void;
  resetBudgets: () => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      budgets: DEFAULT_BUDGETS,

      setBudgetLimit: (category, limit) =>
        set((state) => ({
          budgets: state.budgets.some((b) => b.category === category)
            ? state.budgets.map((b) =>
                b.category === category ? { ...b, limit } : b,
              )
            : [...state.budgets, { category, limit }],
        })),

      resetBudgets: () => set({ budgets: DEFAULT_BUDGETS }),
    }),
    { name: 'finance-budgets' },
  ),
);
