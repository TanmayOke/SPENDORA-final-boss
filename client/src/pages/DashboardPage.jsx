import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import {
  setAddTransactionModalOpen,
  setSelectedMonth,
} from '../features/ui/uiSlice';
import { formatINR, formatMonthLabel } from '../utils/formatters';
import { getMockDashboardSummary } from '../features/dashboard/mockDashboardData';
import StatCard from '../features/dashboard/StatCard';
import TrendBars from '../features/dashboard/TrendBars';
import SpendingDonut from '../features/dashboard/SpendingDonut';
import RecentTransactions from '../features/dashboard/RecentTransactions';
import BudgetProgress from '../features/dashboard/BudgetProgress';
import AIInsightCard from '../features/dashboard/AIInsightCard';
import DashboardSkeleton from '../features/dashboard/DashboardSkeleton';
import DashboardEmptyState from '../features/dashboard/DashboardEmptyState';

const ACCOUNT_TABS = [
  { id: 'all', label: 'All Accounts' },
  { id: 'salary', label: 'Salary & Savings' },
  { id: 'sip', label: 'Mutual Funds / SIP' },
];

export default function DashboardPage() {
  const dispatch = useDispatch();
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const [accountScope, setAccountScope] = useState('all');
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);
  const [exportedNotice, setExportedNotice] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const response = getMockDashboardSummary(selectedMonth, accountScope);
      setDashboard(response.data);
      setLoading(false);
    }, 220);
    return () => clearTimeout(timer);
  }, [selectedMonth, accountScope]);

  const monthLabel = formatMonthLabel(selectedMonth);
  const monthShort = monthLabel.split(' ')[0].slice(0, 3);

  const handleExport = () => {
    setExportedNotice(true);
    setTimeout(() => setExportedNotice(false), 1800);
  };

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
            {dashboard ? (
              <>
                Welcome back, {dashboard.userFirstName}. Your net wealth trajectory is pacing{' '}
                <span className="text-primary font-semibold">
                  +{dashboard.summary.balanceChangePct}%
                </span>{' '}
                ahead of forecast with an active {dashboard.summary.savingsRate}% savings retention.
              </>
            ) : (
              'Monitor monthly inflows, spending thresholds, and AI savings opportunities in INR.'
            )}
          </p>
        </div>

        {/* Account Scope Switcher & Export */}
        <div className="flex items-center gap-2 self-start lg:self-auto max-w-full">
          <div
            role="tablist"
            aria-label="Account scope"
            className="flex p-1 rounded-xl bg-surface-container-high border border-white/[0.06] overflow-x-auto max-w-full"
          >
            {ACCOUNT_TABS.map((tab) => {
              const active = accountScope === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setAccountScope(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-heading text-label-sm whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50 ${
                    active
                      ? 'bg-surface-container text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExport}
            title="Export Ledger Statement"
            aria-label="Export Ledger Statement"
            className="p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface-variant hover:text-on-surface transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-emerald/50"
          >
            <Download className="w-4 h-4" />
          </button>
          {exportedNotice && (
            <span className="text-label-sm font-heading text-primary whitespace-nowrap">
              Statement ready
            </span>
          )}
        </div>
      </motion.section>

      {loading ? (
        <DashboardSkeleton />
      ) : !dashboard ? (
        <DashboardEmptyState
          selectedMonth={selectedMonth}
          onAddTransaction={() => dispatch(setAddTransactionModalOpen(true))}
          onJumpToSampleMonth={() => dispatch(setSelectedMonth('2026-11'))}
        />
      ) : (
        <>
          {/* Row 1: 4 Key Metric Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
            <StatCard
              index={0}
              label="Total Net Wealth"
              value={formatINR(dashboard.summary.totalBalance)}
              badgeText={`+${dashboard.summary.balanceChangePct}%`}
              badgeTone="emerald"
              badgeIcon="upRight"
              footerText={`across ${dashboard.summary.activeAccountsCount} active accounts`}
              sparklinePoints={dashboard.summary.sparklines.balance}
              sparklineTone="emerald"
            />
            <StatCard
              index={1}
              label="Monthly Income"
              value={formatINR(dashboard.summary.income)}
              badgeText={`+${formatINR(dashboard.summary.incomeDeltaAmount)}`}
              badgeTone="emerald"
              badgeIcon="trendingUp"
              footerText="Salary & dividend yields"
              sparklinePoints={dashboard.summary.sparklines.income}
              sparklineTone="emerald"
            />
            <StatCard
              index={2}
              label="Monthly Expenses"
              value={formatINR(dashboard.summary.expenses)}
              badgeText={`${dashboard.summary.expensesChangePct}% MoM`}
              badgeTone="rose"
              badgeIcon="down"
              footerText={`${(
                (dashboard.summary.expenses / (dashboard.summary.income || 1)) *
                100
              ).toFixed(1)}% of incoming liquidity`}
              sparklinePoints={dashboard.summary.sparklines.expenses}
              sparklineTone="rose"
            />
            <StatCard
              index={3}
              label="Net Savings Rate"
              value={`${dashboard.summary.savingsRate}%`}
              valueAccent
              badgeText="Target Met"
              badgeTone="violet"
              badgeIcon="sparkles"
              footerText={`Benchmark ${dashboard.summary.savingsBenchmarkPct.toFixed(1)}% • ${
                dashboard.summary.savingsRateDeltaPct >= 0 ? '+' : ''
              }${dashboard.summary.savingsRateDeltaPct}% MoM`}
              progressPct={dashboard.summary.savingsRate}
            />
          </section>

          {/* Row 2: Income vs Expenses (8 Cols) & Spend Allocation Donut (4 Cols) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <TrendBars
              series={dashboard.cashflowSeries}
              averageSurplus={dashboard.summary.averageMonthlySurplus}
            />
            <SpendingDonut
              categories={dashboard.categorySplit}
              totalSpent={dashboard.summary.expenses}
              monthShortLabel={monthShort}
            />
          </section>

          {/* Row 3: Recent Transactions (7 Cols) + Category Thresholds & AI Insight (5 Cols) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <RecentTransactions
              transactions={dashboard.recentTransactions}
              totalCount={dashboard.summary.totalTransactionsCount}
            />
            <div className="lg:col-span-5 flex flex-col gap-6">
              <BudgetProgress budgets={dashboard.budgets} />
              <AIInsightCard insight={dashboard.aiInsight} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
