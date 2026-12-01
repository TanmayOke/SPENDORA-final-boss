import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AlertCircle, Download, RefreshCw } from 'lucide-react';
import {
  setAddTransactionModalOpen,
  setSelectedMonth,
} from '../features/ui/uiSlice';
import { fetchDashboardSummary } from '../features/dashboard/dashboardSlice';
import { formatINR, formatMonthLabel } from '../utils/formatters';
import StatCard from '../features/dashboard/StatCard';
import TrendBars from '../features/dashboard/TrendBars';
import SpendingDonut from '../features/dashboard/SpendingDonut';
import RecentTransactions from '../features/dashboard/RecentTransactions';
import BudgetProgress from '../features/dashboard/BudgetProgress';
import AIInsightCard from '../features/dashboard/AIInsightCard';
import DashboardSkeleton from '../features/dashboard/DashboardSkeleton';
import DashboardEmptyState from '../features/dashboard/DashboardEmptyState';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const user = useSelector((state) => state.auth.user);
  const { summaryData, loading, error, stale } = useSelector((state) => state.dashboard);
  const [exportedNotice, setExportedNotice] = useState(false);

  const loadSummary = useCallback(() => {
    dispatch(fetchDashboardSummary(selectedMonth));
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary, stale]);

  const monthLabel = formatMonthLabel(selectedMonth);
  const monthShort = monthLabel.split(' ')[0].slice(0, 3);
  const firstName = user?.name?.split(' ')[0] || 'there';

  const handleExport = () => {
    if (!summaryData?.recentTransactions) return;
    const headers = ['Date', 'Type', 'Category', 'Payment Method', 'Amount (INR)', 'Note'];
    const rows = summaryData.recentTransactions.map((tx) => [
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
    link.download = `spendora-summary-${selectedMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setExportedNotice(true);
    setTimeout(() => setExportedNotice(false), 1800);
  };

  const s = summaryData?.summary;

  return (
    <div className="flex flex-col w-full gap-6 lg:gap-8">
      {/* Executive Overview Intro Header */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-on-surface-variant font-heading text-label-sm uppercase tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Real-time Financial Telemetry • INR Portfolios</span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            {monthLabel} Dashboard
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {summaryData?.hasData && s ? (
              <>
                Welcome back, {firstName}. Your net savings rate for {monthShort} is{' '}
                <span className="text-primary font-semibold">{s.savingsRate}%</span> across{' '}
                {s.totalTransactionsCount} transactions.
              </>
            ) : (
              `Welcome back, ${firstName}. Monitor monthly inflows, spending thresholds, and AI insights in INR.`
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto">
          <button
            type="button"
            onClick={handleExport}
            disabled={!summaryData?.hasData}
            title="Export Recent Statement"
            aria-label="Export Recent Statement"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface-variant hover:text-on-surface transition-colors disabled:opacity-45 font-heading text-label-sm"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>{exportedNotice ? 'Exported' : 'Export CSV'}</span>
          </button>
        </div>
      </motion.section>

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
            onClick={loadSummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-heading text-label-sm hover:bg-surface-container-high"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {loading && !summaryData ? (
        <DashboardSkeleton />
      ) : !summaryData?.hasData ? (
        <DashboardEmptyState
          selectedMonth={selectedMonth}
          onAddTransaction={() => dispatch(setAddTransactionModalOpen(true))}
          onJumpToSampleMonth={() => {
            const now = new Date();
            const current = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            dispatch(setSelectedMonth(current));
          }}
        />
      ) : (
        <>
          {/* Row 1: 4 Key Metric Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
            <StatCard
              index={0}
              label="Total Net Balance"
              value={formatINR(s.totalBalance)}
              badgeText={`${s.balanceChangePct >= 0 ? '+' : ''}${s.balanceChangePct}%`}
              badgeTone={s.balanceChangePct >= 0 ? 'emerald' : 'rose'}
              badgeIcon={s.balanceChangePct >= 0 ? 'upRight' : 'down'}
              footerText="Cumulative net cashflow"
              sparklinePoints={s.sparklines.balance}
              sparklineTone="emerald"
            />
            <StatCard
              index={1}
              label="Monthly Income"
              value={formatINR(s.income)}
              badgeText={formatINR(s.incomeDeltaAmount, { signed: true })}
              badgeTone={s.incomeDeltaAmount >= 0 ? 'emerald' : 'rose'}
              badgeIcon="trendingUp"
              footerText="vs previous month"
              sparklinePoints={s.sparklines.income}
              sparklineTone="emerald"
            />
            <StatCard
              index={2}
              label="Monthly Expenses"
              value={formatINR(s.expenses)}
              badgeText={`${s.expensesChangePct >= 0 ? '+' : ''}${s.expensesChangePct}% MoM`}
              badgeTone={s.expensesChangePct <= 0 ? 'emerald' : 'rose'}
              badgeIcon="down"
              footerText={`${
                s.income > 0 ? ((s.expenses / s.income) * 100).toFixed(1) : '0.0'
              }% of monthly inflow`}
              sparklinePoints={s.sparklines.expenses}
              sparklineTone="rose"
            />
            <StatCard
              index={3}
              label="Net Savings Rate"
              value={`${s.savingsRate}%`}
              valueAccent={s.savingsRate >= s.savingsBenchmarkPct}
              badgeText={s.savingsRate >= s.savingsBenchmarkPct ? 'Target Met' : 'Pacing'}
              badgeTone="violet"
              badgeIcon="sparkles"
              footerText={`Benchmark ${s.savingsBenchmarkPct.toFixed(1)}% • ${
                s.savingsRateDeltaPct >= 0 ? '+' : ''
              }${s.savingsRateDeltaPct}% MoM`}
              progressPct={Math.max(0, s.savingsRate)}
            />
          </section>

          {/* Row 2: Income vs Expenses & Spend Allocation Donut */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <TrendBars
              series={summaryData.cashflowSeries}
              averageSurplus={s.averageMonthlySurplus}
            />
            <SpendingDonut
              categories={
                summaryData.categorySplit.length > 0
                  ? summaryData.categorySplit
                  : [{ category: 'No expenses', amount: 0, pct: 0, color: '#64748B' }]
              }
              totalSpent={s.expenses}
              monthShortLabel={monthShort}
            />
          </section>

          {/* Row 3: Recent Transactions + Category Thresholds & AI Insight */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <RecentTransactions
              transactions={summaryData.recentTransactions}
              totalCount={s.totalTransactionsCount}
            />
            <div className="lg:col-span-5 flex flex-col gap-6">
              <BudgetProgress
                budgets={
                  summaryData.budgets || {
                    totalSpent: s.expenses,
                    totalCeiling: 0,
                    items: [],
                  }
                }
              />
              <AIInsightCard
                insight={{
                  title: 'Spendora Autonomous AI',
                  timestamp: 'Phase 12 AI',
                  highlightMerchant: summaryData.categorySplit[0]?.category || 'Top Spending',
                  spikePct: Math.max(0, Math.round(s.expensesChangePct)),
                  suggestedCap: Math.max(1000, Math.round((s.expenses || 5000) * 0.1)),
                  targetSavingsPct: 50,
                  ctaLabel: 'Apply Dining Cap',
                  moreCount: 3,
                }}
              />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
