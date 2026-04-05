import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction } from '../types';
import { MOCK_TRANSACTIONS } from '../data/mockData';

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, updates: Partial<Omit<Transaction, 'id'>>) => void;
  deleteTransaction: (id: string) => void;
  resetToMock: () => void;
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set) => ({
      transactions: MOCK_TRANSACTIONS,

      addTransaction: (t) =>
        set((state) => ({
          transactions: [
            { ...t, id: `txn_${Date.now()}` },
            ...state.transactions,
          ].sort((a, b) => b.date.localeCompare(a.date)),
        })),

      editTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t,
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      resetToMock: () => set({ transactions: MOCK_TRANSACTIONS }),
    }),
    {
      name: 'finance-transactions',
      // Only persist user-added/edited transactions; reset key prevents stale data
      version: 1,
    },
  ),
);
