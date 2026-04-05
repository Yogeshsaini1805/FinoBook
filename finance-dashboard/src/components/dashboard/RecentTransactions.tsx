import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Repeat2 } from 'lucide-react';
import type { Transaction } from '../../types';
import { CATEGORY_META } from '../../types';
import { formatCurrency, formatDateShort } from '../../utils/formatters';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';

interface Props { transactions: Transaction[] }

const RecentTransactions: React.FC<Props> = ({ transactions }) => {
  const recent = transactions.slice(0, 8);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <p className="text-[11px] text-muted-foreground mt-1">Latest transactions</p>
          </div>
          <Button variant="ghost" size="sm" asChild className="h-7 px-2 text-[11px]">
            <Link to="/transactions" className="flex items-center gap-1">
              All <ArrowRight className="w-3 h-3" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 px-3">
        <div className="divide-y divide-border">
          {recent.map((txn) => {
            const color = CATEGORY_META[txn.category].color;
            return (
              <div key={txn.id} className="flex items-center gap-3 py-2.5 px-2 rounded-md hover:bg-muted/40 transition-colors">
                {/* Color indicator */}
                <div
                  className="w-1 h-6 rounded-full shrink-0"
                  style={{ backgroundColor: color }}
                />

                {/* Description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate leading-tight">{txn.description}</p>
                    {txn.isRecurring && <Repeat2 className="w-3 h-3 text-muted-foreground shrink-0" />}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{formatDateShort(txn.date)}</p>
                </div>

                {/* Amount */}
                <p className={`text-xs font-mono font-semibold shrink-0 tabular-nums ${txn.type === 'income' ? 'text-success' : 'text-foreground'}`}>
                  {txn.type === 'income' ? '+' : '−'}{formatCurrency(txn.amount)}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;
