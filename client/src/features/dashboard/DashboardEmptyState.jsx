import { motion } from 'framer-motion';
import { Wallet, Plus, CalendarClock } from 'lucide-react';
import { formatMonthLabel } from '../../utils/formatters';

export default function DashboardEmptyState({
  selectedMonth,
  onAddTransaction,
  onJumpToSampleMonth,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-8 lg:p-12 flex flex-col items-center text-center gap-4"
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
        <Wallet className="w-7 h-7" />
      </div>

      <div className="flex flex-col gap-1.5 max-w-md">
        <h2 className="font-heading text-headline-md text-on-surface font-semibold">
          No activity recorded for {formatMonthLabel(selectedMonth)}
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Log your first income or expense for this period to unlock cashflow trends, budget thresholds, and Spendora AI insights.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
        <button
          type="button"
          onClick={onAddTransaction}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md shadow-emerald-cta transition-colors"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Transaction</span>
        </button>

        {onJumpToSampleMonth && (
          <button
            type="button"
            onClick={onJumpToSampleMonth}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-highlight border border-white/[0.08] text-on-surface font-heading text-label-md transition-colors"
          >
            <CalendarClock className="w-4 h-4 text-primary" />
            <span>View November 2026</span>
          </button>
        )}
      </div>
    </motion.section>
  );
}
