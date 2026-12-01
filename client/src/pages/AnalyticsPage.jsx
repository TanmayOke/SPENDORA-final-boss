import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Flame,
  ArrowUpToLine,
  BadgeCheck,
  Repeat,
  TrendingDown,
  Download,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { formatINR, formatMonthLabel } from '../utils/formatters';
import {
  ANALYTICS_DATA,
  getTrendSeriesByRange,
} from '../features/analytics/mockAnalyticsData';
import SpendingTrendArea from '../features/analytics/SpendingTrendArea';
import DailySpendingHeatmap from '../features/analytics/DailySpendingHeatmap';
import TopExpensesTable from '../features/analytics/TopExpensesTable';
import CategoryRankingBars from '../features/analytics/CategoryRankingBars';
import MonthOverMonthCard from '../features/analytics/MonthOverMonthCard';

const RANGE_OPTIONS = [
  { id: '30d', label: 'Last 30D', subtitle: '4-week cycle' },
  { id: '3m', label: 'Last 3M', subtitle: 'Sep – Nov 2026' },
  { id: '6m', label: 'Last 6 Months', subtitle: 'Jun – Nov 2026' },
  { id: 'ytd', label: 'YTD 2026', subtitle: 'Jan – Nov 2026' },
];

export default function AnalyticsPage() {
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const [range, setRange] = useState('6m');
  const [cadence, setCadence] = useState('weekly');
  const [exported, setExported] = useState(false);

  const trendSeries = useMemo(() => getTrendSeriesByRange(range), [range]);
  const activeRangeObj = RANGE_OPTIONS.find((r) => r.id === range) || RANGE_OPTIONS[2];
  const { kpis } = ANALYTICS_DATA;

  const monthLabel = formatMonthLabel(selectedMonth);
  const monthName = monthLabel.split(' ')[0];
  const monthShort = monthName.slice(0, 3);

  const handleExportReport = () => {
    const headers = ['Category', 'Amount (INR)', 'Share (%)'];
    const rows = ANALYTICS_DATA.categoryRanking.map((c) => [c.label, c.amount, c.pct]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `spendora-analytics-${selectedMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col w-full gap-6 lg:gap-8"
    >
      {/* Header & Range Controls */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-on-surface-variant font-heading text-label-sm uppercase tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Telemetry Stream • Live Ledger Feed</span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface tracking-tight">
            Spending &amp; Cashflow Analytics
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-3xl">
            Historical financial velocity, categorical drift, and daily burn intensity for {monthLabel}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Date range"
            className="flex items-center p-1 rounded-xl bg-surface-container-low border border-white/[0.06] overflow-x-auto max-w-full"
          >
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                role="tab"
                aria-selected={range === opt.id}
                type="button"
                onClick={() => setRange(opt.id)}
                className={`px-3 py-1.5 rounded-lg font-heading text-label-sm whitespace-nowrap transition-colors ${
                  range === opt.id
                    ? 'bg-surface-container-high text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center p-1 rounded-xl bg-surface-container-low border border-white/[0.06]">
            {['daily', 'weekly', 'monthly'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCadence(c)}
                className={`px-2.5 py-1.5 rounded-lg font-heading text-label-sm capitalize transition-colors ${
                  cadence === c
                    ? 'bg-surface-container-high text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportReport}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high border border-white/[0.07] text-on-surface font-heading text-label-md transition-colors"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>{exported ? 'Exported' : 'Export Report'}</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        <article className="rounded-xl bg-surface-container border border-white/[0.07] p-5 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="font-heading text-label-sm uppercase tracking-wider">
              Average Daily Burn
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="font-heading text-tabular-lg font-bold text-on-surface">
                {formatINR(kpis.avgDailyBurn)}
              </span>
              <span className="font-heading text-label-sm text-on-surface-variant">/ day</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-primary/10 text-primary font-heading text-label-sm tabular-nums">
                <TrendingDown className="w-3.5 h-3.5" />
                {Math.abs(kpis.avgDailyDeltaPct)}%
              </span>
              <span className="text-xs text-on-surface-variant">vs last month pacing</span>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-white/[0.05] flex justify-between text-label-sm font-heading text-on-surface-variant tabular-nums">
            <span>Target: {formatINR(kpis.dailyTarget)}/day</span>
            <span className="text-primary font-semibold">93.5% Disciplined</span>
          </div>
        </article>

        <article className="rounded-xl bg-surface-container border border-white/[0.07] p-5 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="font-heading text-label-sm uppercase tracking-wider">
              Peak Outflow Day
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-tertiary">
              <ArrowUpToLine className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="font-heading text-tabular-lg font-bold text-on-surface">
                {formatINR(kpis.peakDayAmount)}
              </span>
              <span className="font-heading text-label-sm text-tertiary font-semibold">Spike</span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-label-sm">
              <span className="font-heading text-on-surface font-semibold">{kpis.peakDayDate}</span>
              <span className="text-on-surface-variant">• {kpis.peakDayLabel}</span>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-white/[0.05] flex justify-between text-label-sm font-heading text-on-surface-variant tabular-nums">
            <span>Cycle day #5</span>
            <span className="text-tertiary">{kpis.peakSharePct}% of monthly burn</span>
          </div>
        </article>

        <article className="rounded-xl bg-surface-container border border-white/[0.07] p-5 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="font-heading text-label-sm uppercase tracking-wider">
              Lowest Spend Day
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
              <BadgeCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="font-heading text-tabular-lg font-bold text-on-surface">
                {formatINR(kpis.lowestDayAmount)}
              </span>
              <span className="font-heading text-label-sm text-primary font-semibold">
                Minimalist
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-label-sm">
              <span className="font-heading text-on-surface font-semibold">
                {kpis.lowestDayDate}
              </span>
              <span className="text-on-surface-variant">• {kpis.lowestDayLabel}</span>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-white/[0.05] flex justify-between text-label-sm font-heading text-on-surface-variant">
            <span>No discretionary orders</span>
            <span className="text-primary font-semibold">100% In Budget</span>
          </div>
        </article>

        <article className="rounded-xl bg-surface-container border border-white/[0.07] p-5 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="font-heading text-label-sm uppercase tracking-wider">
              Recurring Velocity
            </span>
            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
              <Repeat className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="font-heading text-tabular-lg font-bold text-on-surface">
                {formatINR(kpis.recurringTotal)}
              </span>
              <span className="font-heading text-label-sm text-on-surface-variant">fixed</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-0.5 rounded-full bg-secondary-container/40 text-secondary font-heading text-label-sm tabular-nums">
                {kpis.recurringSharePct}% of Total
              </span>
              <span className="text-xs text-on-surface-variant">Committed capital</span>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-white/[0.05] flex justify-between text-label-sm font-heading text-on-surface-variant">
            <span>SIPs + Rent + Bills</span>
            <span className="text-secondary font-semibold">
              {kpis.recurringMandates} Active Mandates
            </span>
          </div>
        </article>
      </section>

      {/* Main Trend Area Chart */}
      <SpendingTrendArea data={trendSeries} rangeLabel={activeRangeObj.subtitle} />

      {/* Mid Grid: 7 Cols (Heatmap + Top 5) & 5 Cols (Category Ranking + MoM Comparison) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <DailySpendingHeatmap
            days={ANALYTICS_DATA.dailyHeatmap}
            leadingEmptyDays={ANALYTICS_DATA.leadingEmptyDays}
            monthShort={monthShort}
          />
          <TopExpensesTable items={ANALYTICS_DATA.topExpenses} />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <CategoryRankingBars
            categories={ANALYTICS_DATA.categoryRanking}
            monthName={monthName}
          />
          <MonthOverMonthCard items={ANALYTICS_DATA.momComparison} />
        </div>
      </div>

      {/* Bottom Predictive Forecast Callout */}
      <section className="relative overflow-hidden rounded-xl bg-surface-container border border-secondary/20 p-5 lg:p-6 shadow-ai-aura flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-container/15 via-transparent to-primary/10 pointer-events-none" />
        <div className="flex items-start gap-3.5 relative z-10 max-w-4xl">
          <div className="w-10 h-10 rounded-xl bg-secondary-container/30 text-secondary flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-heading text-label-md font-bold text-secondary">
                Autonomous Predictive Engine
              </span>
              <span className="px-2 py-0.5 rounded-full bg-secondary-container/30 text-secondary font-heading text-[11px] font-semibold">
                Next Month Forecast
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface">
              At your current burn velocity of{' '}
              <strong className="text-primary tabular-nums">{formatINR(kpis.avgDailyBurn)}/day</strong>,
              projected next-month expenses stabilize near{' '}
              <strong className="text-on-surface tabular-nums">₹1,58,000</strong>, unlocking an
              estimated <strong className="text-primary tabular-nums">+₹10,420</strong> surplus for
              your savings goals.
            </p>
          </div>
        </div>

        <Link
          to="/ai-insights"
          className="relative z-10 w-full md:w-auto px-4 py-2.5 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-semibold shadow-emerald-cta inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          <span>Explore AI Insights</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </motion.div>
  );
}
