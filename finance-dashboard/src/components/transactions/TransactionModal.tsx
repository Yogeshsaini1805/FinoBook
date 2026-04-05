import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Dialog, DialogContent, DialogHeader, DialogBody, DialogFooter, DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '../ui/select';
import type { Transaction, Category, TransactionType } from '../../types';
import { ALL_CATEGORIES, INCOME_CATEGORIES } from '../../types';
import { useTransactionStore } from '../../store/transactionStore';
import { cn } from '../../lib/utils';

interface Props {
  open: boolean;
  onClose: () => void;
  editTarget?: Transaction | null;
}

type FormValues = {
  date: string;
  description: string;
  category: Category;
  type: TransactionType;
  amount: string;
  isRecurring: boolean;
};

const TransactionModal: React.FC<Props> = ({ open, onClose, editTarget }) => {
  const { addTransaction, editTransaction } = useTransactionStore();
  const isEdit = Boolean(editTarget);

  const { control, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      date: new Date().toISOString().slice(0, 10),
      description: '',
      category: 'Food & Dining',
      type: 'expense',
      amount: '',
      isRecurring: false,
    },
  });

  const watchedType = watch('type');

  useEffect(() => {
    const cur = watch('category');
    const isIncome = INCOME_CATEGORIES.includes(cur);
    if (watchedType === 'income' && !isIncome) setValue('category', 'Salary');
    if (watchedType === 'expense' && isIncome) setValue('category', 'Food & Dining');
  }, [watchedType, setValue, watch]);

  useEffect(() => {
    if (editTarget) {
      reset({
        date: editTarget.date,
        description: editTarget.description,
        category: editTarget.category,
        type: editTarget.type,
        amount: String(editTarget.amount),
        isRecurring: editTarget.isRecurring,
      });
    } else {
      reset({ date: new Date().toISOString().slice(0, 10), description: '', category: 'Food & Dining', type: 'expense', amount: '', isRecurring: false });
    }
  }, [editTarget, open, reset]);

  const onSubmit = (data: FormValues) => {
    const payload = { ...data, amount: Number(data.amount), tags: [] };
    if (isEdit && editTarget) editTransaction(editTarget.id, payload);
    else addTransaction(payload);
    onClose();
  };

  const availableCategories = ALL_CATEGORIES.filter((c) =>
    watchedType === 'income' ? INCOME_CATEGORIES.includes(c) : !INCOME_CATEGORIES.includes(c),
  );

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Transaction' : 'New Transaction'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogBody className="space-y-4">
            {/* Type selector */}
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-2 gap-2">
                  {(['expense', 'income'] as TransactionType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => field.onChange(t)}
                      className={cn(
                        'py-2 text-xs font-semibold uppercase tracking-widest rounded-md border transition-colors',
                        field.value === t
                          ? t === 'expense'
                            ? 'bg-destructive/10 text-destructive border-destructive/25'
                            : 'bg-success/10 text-success border-success/25'
                          : 'text-muted-foreground border-border hover:bg-muted',
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            />

            {/* Date */}
            <div className="space-y-1.5">
              <Label htmlFor="date">Date</Label>
              <Controller
                name="date"
                control={control}
                rules={{ required: 'Required' }}
                render={({ field }) => (
                  <Input id="date" type="date" {...field} className={errors.date ? 'border-destructive' : ''} />
                )}
              />
              {errors.date && <p className="text-[11px] text-destructive">{errors.date.message}</p>}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="desc">Description</Label>
              <Controller
                name="description"
                control={control}
                rules={{ required: 'Required', minLength: { value: 2, message: 'Too short' } }}
                render={({ field }) => (
                  <Input id="desc" placeholder="e.g. Swiggy order" {...field} className={errors.description ? 'border-destructive' : ''} />
                )}
              />
              {errors.description && <p className="text-[11px] text-destructive">{errors.description.message}</p>}
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {availableCategories.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <Label htmlFor="amount">Amount (₹)</Label>
              <Controller
                name="amount"
                control={control}
                rules={{ required: 'Required', min: { value: 1, message: 'Must be > 0' } }}
                render={({ field }) => (
                  <Input
                    id="amount"
                    type="number"
                    min={1}
                    placeholder="0"
                    {...field}
                    className={cn('font-mono', errors.amount ? 'border-destructive' : '')}
                  />
                )}
              />
              {errors.amount && <p className="text-[11px] text-destructive">{errors.amount.message}</p>}
            </div>

            {/* Recurring */}
            <Controller
              name="isRecurring"
              control={control}
              render={({ field }) => (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="recurring"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <Label htmlFor="recurring" className="cursor-pointer">
                    Mark as recurring transaction
                  </Label>
                </div>
              )}
            />
          </DialogBody>

          <DialogFooter>
            <Button type="button" variant="outline" size="sm" onClick={onClose}>Cancel</Button>
            <Button type="submit" size="sm">{isEdit ? 'Save Changes' : 'Add Transaction'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionModal;
