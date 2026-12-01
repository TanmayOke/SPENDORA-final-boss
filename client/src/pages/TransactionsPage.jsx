import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { setAddTransactionModalOpen } from '../features/ui/uiSlice';
import { INITIAL_MOCK_TRANSACTIONS } from '../features/transactions/mockTransactionsData';
import TransactionsSummaryRibbon from '../features/transactions/TransactionsSummaryRibbon';
import TransactionsFilterBar from '../features/transactions/TransactionsFilterBar';
import TransactionsLedger from '../features/transactions/TransactionsLedger';
import TransactionsEmptyState from '../features/transactions/TransactionsEmptyState';
import TransactionSlideOver from '../features/transactions/TransactionSlideOver';
import DeleteConfirmModal from '../features/transactions/DeleteConfirmModal';

const PAGE_SIZE = 8;

export default function TransactionsPage() {
  const dispatch = useDispatch();
  const { selectedMonth, addTransactionModalOpen } = useSelector((state) => state.ui);

  const [transactions, setTransactions] = useState(INITIAL_MOCK_TRANSACTIONS);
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

  // Debounce search input by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim().toLowerCase());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Open slide-over when TopBar or MobileTabBar triggers Add Transaction on /transactions
  useEffect(() => {
    if (addTransactionModalOpen) {
      setEditingTx(null);
      setDrawerOpen(true);
      dispatch(setAddTransactionModalOpen(false));
    }
  }, [addTransactionModalOpen, dispatch]);

  const counts = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').length;
    const expense = transactions.filter((t) => t.type === 'expense').length;
    return { all: transactions.length, income, expense };
  }, [transactions]);

  const filtered = useMemo(() => {
    const result = transactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
      if (paymentFilter !== 'all' && tx.paymentMethod !== paymentFilter) return false;

      const txDate = tx.date.slice(0, 10);
      if (dateFrom && txDate < dateFrom) return false;
      if (dateTo && txDate > dateTo) return false;

      if (debouncedSearch) {
        const haystack = `${tx.title} ${tx.note} ${tx.category} ${tx.paymentMethod}`.toLowerCase();
        if (!haystack.includes(debouncedSearch)) return false;
      }

      return true;
    });

    result.sort((a, b) => {
      if (sortBy === 'oldest') return a.date.localeCompare(b.date);
      if (sortBy === 'amount') return b.amount - a.amount;
      return b.date.localeCompare(a.date);
    });

    return result;
  }, [transactions, typeFilter, categoryFilter, paymentFilter, dateFrom, dateTo, debouncedSearch, sortBy]);

  const totals = useMemo(() => {
    const inflow = filtered
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const outflow = filtered
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      inflow,
      outflow,
      net: inflow - outflow,
    };
  }, [filtered]);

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

  const handleSaveTx = (saved) => {
    setTransactions((prev) => {
      const exists = prev.some((item) => item._id === saved._id);
      if (exists) {
        return prev.map((item) => (item._id === saved._id ? saved : item));
      }
      return [saved, ...prev];
    });
    setDrawerOpen(false);
    setEditingTx(null);
  };

  const handleConfirmDelete = (id) => {
    setTransactions((prev) => prev.filter((item) => item._id !== id));
    setDeletingTx(null);
  };

  const handleExportCsv = () => {
    const headers = ['Date', 'Type', 'Title', 'Category', 'Payment Method', 'Amount (INR)', 'Note'];
    const rows = filtered.map((tx) => [
      tx.date,
      tx.type,
      `"${(tx.title || '').replace(/"/g, '""')}"`,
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
        totalCount={filtered.length}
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

      {filtered.length === 0 ? (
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
          transactions={filtered}
          totalFiltered={filtered.length}
          page={page}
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
