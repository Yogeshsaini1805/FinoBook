import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '../ui/select';
import type { Category, TransactionType } from '../../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../types';
import { useFilterStore } from '../../store/filterStore';

const ALL_FILTER_CATS: Category[] = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

const TransactionFilters: React.FC = () => {
  const {
    search, categories, type, dateFrom, dateTo,
    setSearch, setCategories, setType, setDateFrom, setDateTo, resetFilters,
  } = useFilterStore();

  const hasFilters = search || categories.length > 0 || type !== 'all' || dateFrom || dateTo;

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <div className="flex flex-wrap gap-2 items-end">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions…"
            className="pl-8"
          />
        </div>

        {/* Type */}
        <Select value={type} onValueChange={(v) => setType(v as TransactionType | 'all')}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        {/* Category */}
        <Select
          value={categories[0] ?? '__all__'}
          onValueChange={(v) => setCategories(v === '__all__' ? [] : [v as Category])}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category">
              {categories.length === 0 ? 'All Categories' : categories.length === 1 ? categories[0] : `${categories.length} selected`}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__all__">All Categories</SelectItem>
            {ALL_FILTER_CATS.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date from */}
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="w-36 text-xs"
          placeholder="From"
        />
        {/* Date to */}
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="w-36 text-xs"
          placeholder="To"
        />

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="gap-1.5 text-muted-foreground">
            <X className="w-3 h-3" /> Clear
          </Button>
        )}
      </div>

      {/* Active filter chips */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground"
            >
              {c}
              <button
                onClick={() => setCategories(categories.filter((x) => x !== c))}
                className="hover:text-foreground transition-colors"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionFilters;
