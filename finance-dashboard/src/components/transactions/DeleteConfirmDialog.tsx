import React from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  Dialog, DialogContent, DialogHeader, DialogBody, DialogFooter, DialogTitle, DialogDescription,
} from '../ui/dialog';
import { Button } from '../ui/button';
import type { Transaction } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';

interface Props {
  transaction: Transaction | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmDialog: React.FC<Props> = ({ transaction, onConfirm, onCancel }) => (
  <Dialog open={Boolean(transaction)} onOpenChange={(v) => !v && onCancel()}>
    <DialogContent className="max-w-sm">
      <DialogHeader>
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-warning" />
          <DialogTitle>Delete Transaction</DialogTitle>
        </div>
      </DialogHeader>
      <DialogBody>
        <DialogDescription className="leading-relaxed">
          Permanently delete{' '}
          <span className="font-medium text-foreground">"{transaction?.description}"</span>
          {transaction && (
            <> — {formatCurrency(transaction.amount)} on {formatDate(transaction.date)}</>
          )}?
          This cannot be undone.
        </DialogDescription>
      </DialogBody>
      <DialogFooter>
        <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
        <Button
          size="sm"
          className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          onClick={onConfirm}
        >
          Delete
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export default DeleteConfirmDialog;
