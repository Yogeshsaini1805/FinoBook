import { create } from 'zustand';
import type { Filters, Category, TransactionType, SortField, SortDir } from '../types';

interface FilterState extends Filters {
  sortField: SortField;
  sortDir: SortDir;
  page: number;
  pageSize: number;
  setSearch: (v: string) => void;
  setCategories: (v: Category[]) => void;
  setType: (v: TransactionType | 'all') => void;
  setDateFrom: (v: string) => void;
  setDateTo: (v: string) => void;
  setSort: (field: SortField, dir: SortDir) => void;
  setPage: (n: number) => void;
  setPageSize: (n: number) => void;
  resetFilters: () => void;
}

const DEFAULT: Omit<FilterState, keyof Omit<FilterState, keyof Filters | 'sortField' | 'sortDir' | 'page' | 'pageSize'>> = {
  search: '',
  categories: [],
  type: 'all',
  dateFrom: '',
  dateTo: '',
  sortField: 'date',
  sortDir: 'desc',
  page: 0,
  pageSize: 25,
};

export const useFilterStore = create<FilterState>()((set) => ({
  ...DEFAULT,

  setSearch: (search) => set({ search, page: 0 }),
  setCategories: (categories) => set({ categories, page: 0 }),
  setType: (type) => set({ type, page: 0 }),
  setDateFrom: (dateFrom) => set({ dateFrom, page: 0 }),
  setDateTo: (dateTo) => set({ dateTo, page: 0 }),
  setSort: (sortField, sortDir) => set({ sortField, sortDir }),
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 0 }),
  resetFilters: () => set({ ...DEFAULT }),
}));
