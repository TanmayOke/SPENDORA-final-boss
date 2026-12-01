import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { addToast, setAddTransactionModalOpen } from '../features/ui/uiSlice';
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from '../features/transactions/transactionsSlice';
import TransactionsSummaryRibbon from '../features/transactions/TransactionsSummaryRibbon';
import TransactionsFilterBar from '../features/transactions/TransactionsFilterBar';
import TransactionsLedger from '../features/transactions/TransactionsLedger';
import TransactionsEmptyState from '../features/transactions/TransactionsEmptyState';
import TransactionSlideOver from '../features/transactions/TransactionSlideOver';
import DeleteConfirmModal from '../features/transactions/DeleteConfirmModal';

const PAGE_SIZE = 8;

function LedgerSkeleton() {
  return (
    <div
      className="rounded-xl bg-surface-container-low border border-white/[0.06] p-5 flex flex-col gap-3 animate-pulse"
      aria-busy="true"
      aria-label="Loading transactions"
    >
      <div className="h-9 w-full rounded-lg bg-surface-container" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-14 w-full rounded-xl bg-surface-container" />
      ))}
    </div>
  );
}

export default function TransactionsPage() {
  const dispatch = useDispatch();
  const { selectedMonth, addTransactionModalOpen } = useSelector((state) => state.ui);
  const { items, pagination, totals, counts, loading, error } = useSelector(
    (state) => state.transactions
  );

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingTx, setDeletingTx] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (addTransactionModalOpen) {
      setEditingTx(null);
      setDrawerOpen(true);
      dispatch(setAddTransactionModalOpen(false));
    }
  }, [addTransactionModalOpen, dispatch]);

  const loadTransactions = useCallback(() => {
    dispatch(
      fetchTransactions({
        month: dateFrom || dateTo ? undefined : selectedMonth,
        type: typeFilter,
        category: categoryFilter,
        paymentMethod: paymentFilter,
        search: debouncedSearch,
        startDate: dateFrom,
        endDate: dateTo,
        sort: sortBy,
        page,
        limit: PAGE_SIZE,
      })
    );
  }, [
    dispatch,
    selectedMonth,
    typeFilter,
    categoryFilter,
    paymentFilter,
    debouncedSearch,
    dateFrom,
    dateTo,
    sortBy,
    page,
  ]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const hasActiveFilters = Boolean(
    debouncedSearch ||
      typeFilter !== 'all' ||
      categoryFilter !== 'all' ||
      paymentFilter !== 'all' ||
      dateFrom ||
      dateTo
  );

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setPaymentFilter('all');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const handleCycleSort = () => {
    setSortBy((prev) =>
      prev === 'newest' ? 'oldest' : prev === 'oldest' ? 'amount' : 'newest'
    );
    setPage(1);
  };

  const handleSaveTx = async (payload) => {
    const isEdit = Boolean(editingTx?._id);
    setDrawerOpen(false);
    setEditingTx(null);

    const body = {
      type: payload.type,
      amount: payload.amount,
      category: payload.category,
      note: payload.note,
      date: payload.date,
      paymentMethod: payload.paymentMethod,
    };

    if (isEdit) {
      const res = await dispatch(updateTransaction({ id: editingTx._id, updates: body }));
      if (updateTransaction.fulfilled.match(res)) {
        dispatch(addToast({ type: 'success', message: 'Transaction updated.' }));
        loadTransactions();
      } else {
        dispatch(
          addToast({ type: 'error', message: res.payload || 'Could not update transaction.' })
        );
      }
    } else {
      const res = await dispatch(createTransaction(body));
      if (createTransaction.fulfilled.match(res)) {
        dispatch(addToast({ type: 'success', message: 'Transaction added to ledger.' }));
        loadTransactions();
      } else {
        dispatch(
          addToast({ type: 'error', message: res.payload || 'Could not add transaction.' })
        );
      }
    }
  };

  const handleConfirmDelete = async (id) => {
    setDeletingTx(null);
    const res = await dispatch(deleteTransaction(id));
    if (deleteTransaction.fulfilled.match(res)) {
      dispatch(addToast({ type: 'success', message: 'Transaction deleted.' }));
      loadTransactions();
    } else {
      dispatch(
        addToast({ type: 'error', message: res.payload || 'Could not delete transaction.' })
      );
    }
  };

  const handleExportCsv = () => {
    const headers = ['Date', 'Type', 'Category', 'Payment Method', 'Amount (INR)', 'Note'];
    const rows = items.map((tx) => [
      tx.date,
      tx.type,
      tx.category,
      `"${(tx.paymentMethod || '').replace(/"/g, '""')}"`,
      tx.type === 'income' ? tx.amount : -tx.amount,
      `"${(tx.note || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `spendora-transactions-${selectedMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col w-full gap-6 relative"
    >
      <TransactionsSummaryRibbon
        selectedMonth={selectedMonth}
        totalCount={pagination.total}
        totalInflow={totals.inflow}
        totalOutflow={totals.outflow}
        netCashflow={totals.net}
        onOpenAdd={() => {
          setEditingTx(null);
          setDrawerOpen(true);
        }}
      />

      <TransactionsFilterBar
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        typeFilter={typeFilter}
        onTypeFilterChange={(val) => {
          setTypeFilter(val);
          setPage(1);
        }}
        counts={counts}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={(val) => {
          setCategoryFilter(val);
          setPage(1);
        }}
        paymentFilter={paymentFilter}
        onPaymentFilterChange={(val) => {
          setPaymentFilter(val);
          setPage(1);
        }}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={(val) => {
          setDateFrom(val);
          setPage(1);
        }}
        onDateToChange={(val) => {
          setDateTo(val);
          setPage(1);
        }}
        sortBy={sortBy}
        onCycleSort={handleCycleSort}
        onExportCsv={handleExportCsv}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-rose/10 border border-rose/30 p-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-rose">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="font-body text-body-md">{error}</span>
          </div>
          <button
            type="button"
            onClick={loadTransactions}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-heading text-label-sm hover:bg-surface-container-high"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {loading && items.length === 0 ? (
        <LedgerSkeleton />
      ) : items.length === 0 ? (
        <TransactionsEmptyState
          hasFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          onOpenAdd={() => {
            setEditingTx(null);
            setDrawerOpen(true);
          }}
        />
      ) : (
        <TransactionsLedger
          transactions={items}
          totalFiltered={pagination.total}
          page={pagination.page}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
          onEdit={(tx) => {
            setEditingTx(tx);
            setDrawerOpen(true);
          }}
          onRequestDelete={(tx) => setDeletingTx(tx)}
        />
      )}

      <TransactionSlideOver
        open={drawerOpen}
        editingTx={editingTx}
        onClose={() => {
          setDrawerOpen(false);
          setEditingTx(null);
        }}
        onSave={handleSaveTx}
      />

      <DeleteConfirmModal
        transaction={deletingTx}
        onCancel={() => setDeletingTx(null)}
        onConfirm={handleConfirmDelete}
      />
    </motion.div>
  );
}
