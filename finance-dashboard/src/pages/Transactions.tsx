import React from 'react';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionsTable from '../components/transactions/TransactionsTable';

const Transactions: React.FC = () => (
  <div className="space-y-4">
    <TransactionFilters />
    <TransactionsTable />
  </div>
);

export default Transactions;
