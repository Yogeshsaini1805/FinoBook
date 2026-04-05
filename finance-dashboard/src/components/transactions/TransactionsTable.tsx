import React, { useMemo, useState, useCallback } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import {
  ChevronsUpDown, ChevronUp, ChevronDown,
  Pencil, Trash2, Repeat2, Download, Plus, ChevronLeft, ChevronRight,
} from 'lucide-react';
import type { Transaction } from '../../types';
import { CATEGORY_META } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useTransactionStore } from '../../store/transactionStore';
import { useFilterStore } from '../../store/filterStore';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import CategoryBadge from '../common/CategoryBadge';
import EmptyState from '../common/EmptyState';
import TransactionModal from './TransactionModal';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import { cn } from '../../lib/utils';

const col = createColumnHelper<Transaction>();

const SortIcon: React.FC<{ sorted: false | 'asc' | 'desc' }> = ({ sorted }) => {
  if (sorted === 'asc')  return <ChevronUp className="w-3 h-3 ml-1 text-primary" />;
  if (sorted === 'desc') return <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
  return <ChevronsUpDown className="w-3 h-3 ml-1 text-muted-foreground/50" />;
};

const TransactionsTable: React.FC = () => {
  const { transactions, deleteTransaction } = useTransactionStore();
  const { search, categories, type, dateFrom, dateTo } = useFilterStore();
  const { role } = useAuthStore();
  const isAdmin = role === 'admin';

  const [sorting, setSorting]         = useState<SortingState>([{ id: 'date', desc: true }]);
  const [pagination, setPagination]   = useState({ pageIndex: 0, pageSize: 25 });
  const [editTarget, setEditTarget]   = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
  const [modalOpen, setModalOpen]     = useState(false);

  // ── Filter ─────────────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return transactions.filter((t) => {
      if (q && !t.description.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false;
      if (categories.length > 0 && !categories.includes(t.category)) return false;
      if (type !== 'all' && t.type !== type) return false;
      if (dateFrom && t.date < dateFrom) return false;
      if (dateTo   && t.date > dateTo)   return false;
      return true;
    });
  }, [transactions, search, categories, type, dateFrom, dateTo]);

  // ── CSV export ─────────────────────────────────────────────────────────────
  const exportCSV = useCallback(() => {
    const header = 'Date,Description,Category,Type,Amount (INR),Recurring';
    const rows   = filtered.map((t) =>
      [t.date, `"${t.description}"`, t.category, t.type, t.amount, t.isRecurring].join(','),
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filtered]);

  // ── Columns ────────────────────────────────────────────────────────────────
  const columns = useMemo(() => {
    const base = [
      col.accessor('date', {
        header: 'Date',
        size: 110,
        cell: (i) => (
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {formatDate(i.getValue())}
          </span>
        ),
      }),
      col.accessor('description', {
        header: 'Description',
        size: 240,
        cell: (i) => (
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-1 h-4 rounded-full shrink-0"
              style={{ backgroundColor: CATEGORY_META[i.row.original.category].color }}
            />
            <span className="text-xs font-medium text-foreground truncate">{i.getValue()}</span>
            {i.row.original.isRecurring && (
              <Repeat2 className="w-3 h-3 text-muted-foreground/50 shrink-0" />
            )}
          </div>
        ),
      }),
      col.accessor('category', {
        header: 'Category',
        size: 160,
        cell: (i) => <CategoryBadge category={i.getValue()} />,
      }),
      col.accessor('type', {
        header: 'Type',
        size: 90,
        cell: (i) => (
          <Badge variant={i.getValue() === 'income' ? 'success' : 'destructive'}>
            {i.getValue()}
          </Badge>
        ),
      }),
      col.accessor('amount', {
        header: 'Amount',
        size: 130,
        meta: { align: 'right' },
        cell: (i) => (
          <span className={cn(
            'text-xs font-mono font-semibold tabular-nums',
            i.row.original.type === 'income' ? 'text-success' : 'text-foreground',
          )}>
            {i.row.original.type === 'income' ? '+' : '−'}{formatCurrency(i.getValue())}
          </span>
        ),
      }),
    ];

    if (isAdmin) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (base as any[]).push(
        col.display({
          id: 'actions',
          size: 72,
          cell: (i) => (
            <div className="flex items-center gap-1 justify-end">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => { setEditTarget(i.row.original); setModalOpen(true); }}
              >
                <Pencil className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => setDeleteTarget(i.row.original)}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          ),
        }),
      );
    }

    return base;
  }, [isAdmin]);

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting, pagination },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const { pageIndex, pageSize } = pagination;
  const totalRows  = filtered.length;
  const pageCount  = Math.ceil(totalRows / pageSize);
  const rowStart   = pageIndex * pageSize + 1;
  const rowEnd     = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-muted-foreground">
          <span className="text-foreground font-medium">{totalRows.toLocaleString()}</span> transactions
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
            <Download className="w-3 h-3" /> Export CSV
          </Button>
          {isAdmin && (
            <Button size="sm" onClick={() => { setEditTarget(null); setModalOpen(true); }} className="gap-1.5">
              <Plus className="w-3 h-3" /> Add Transaction
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="hover:bg-transparent">
                {hg.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sorted  = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      style={{ width: header.getSize() }}
                      className={cn(
                        (header.column.columnDef.meta as any)?.align === 'right' && 'text-right',
                        canSort && 'cursor-pointer select-none',
                      )}
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                    >
                      <div className={cn('flex items-center', (header.column.columnDef.meta as any)?.align === 'right' && 'justify-end')}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && <SortIcon sorted={sorted} />}
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState
                    title="No transactions found"
                    description="Adjust your search or filters to find what you're looking for."
                  />
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn((cell.column.columnDef.meta as any)?.align === 'right' && 'text-right')}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination bar */}
        {totalRows > 0 && (
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-muted/20">
            <p className="text-[11px] text-muted-foreground">
              {rowStart}–{rowEnd} of {totalRows}
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setPagination((p) => ({ ...p, pageIndex: p.pageIndex - 1 }))}
                disabled={pageIndex === 0}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </Button>
              <span className="text-[11px] text-muted-foreground px-1.5">
                {pageIndex + 1} / {pageCount}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setPagination((p) => ({ ...p, pageIndex: p.pageIndex + 1 }))}
                disabled={pageIndex >= pageCount - 1}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null); }}
        editTarget={editTarget}
      />
      <DeleteConfirmDialog
        transaction={deleteTarget}
        onConfirm={() => { deleteTarget && deleteTransaction(deleteTarget.id); setDeleteTarget(null); }}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
};

export default TransactionsTable;
