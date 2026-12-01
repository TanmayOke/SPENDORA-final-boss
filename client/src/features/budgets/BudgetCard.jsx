import { motion } from 'framer-motion';
import {
  Utensils,
  Home,
  ShoppingBag,
  Car,
  HeartPulse,
  Zap,
  GraduationCap,
  Film,
  Layers,
  AlertTriangle,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { getBudgetHealth } from './mockBudgetsData';

const CATEGORY_ICONS = {
  Food: Utensils,
  Rent: Home,
  Shopping: ShoppingBag,
  Transport: Car,
  Health: HeartPulse,
  Bills: Zap,
  Education: GraduationCap,
  Entertainment: Film,
  Other: Layers,
};

const TONE_STYLES = {
  over: {
    topBar: 'bg-rose',
    iconBox: 'bg-rose/15 text-rose',
    pill: 'bg-rose/15 text-rose border border-rose/25',
    amount: 'text-rose',
    pct: 'text-rose',
    progressBar: 'bg-rose',
  },
  near: {
    topBar: 'bg-amber',
    iconBox: 'bg-amber/15 text-amber',
    pill: 'bg-amber/15 text-amber border border-amber/25',
    amount: 'text-on-surface',
    pct: 'text-amber',
    progressBar: 'bg-amber',
  },
  ok: {
    topBar: 'bg-primary',
    iconBox: 'bg-primary/10 text-primary',
    pill: 'bg-primary/10 text-primary border border-primary/20',
    amount: 'text-on-surface',
    pct: 'text-primary',
    progressBar: 'bg-primary',
  },
};

export default function BudgetCard({ budget, index = 0, onAdjust, onDelete }) {
  const health = getBudgetHealth(budget.spent, budget.limit);
  const style = TONE_STYLES[health.key];
  const Icon = CATEGORY_ICONS[budget.category] || Layers;
  const barWidth = Math.min(100, Math.max(0, health.pct));

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="flex flex-col justify-between rounded-2xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card hover:bg-surface-container-high/70 transition-all relative group overflow-hidden"
    >
      <div className={`absolute top-0 left-0 right-0 h-1 ${style.topBar}`} />

      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${style.iconBox}`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-heading text-[17px] font-semibold text-on-surface truncate">
                {budget.title || budget.category}
              </h3>
              <span className="text-on-surface-variant font-body text-xs block truncate">
                {budget.subtitle || `${budget.category} monthly cap`}
              </span>
            </div>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full font-heading text-label-sm font-semibold inline-flex items-center gap-1 shrink-0 ${style.pill}`}
          >
            {health.key === 'over' && <AlertTriangle className="w-3.5 h-3.5" />}
            <span>
              {health.key === 'over'
                ? `Over (${formatINR(health.diff)})`
                : health.label}
            </span>
          </span>
        </div>

        {/* Amounts */}
        <div className="flex items-baseline justify-between mb-2 tabular-nums">
          <div>
            <span className={`font-heading text-tabular-lg font-bold tracking-tight ${style.amount}`}>
              {formatINR(budget.spent)}
            </span>
            <span className="text-on-surface-variant font-heading text-tabular-sm">
              {' '}
              / {formatINR(budget.limit)}
            </span>
          </div>
          <span className={`font-heading text-tabular-sm font-bold ${style.pct}`}>
            {health.pct.toFixed(1)}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${style.progressBar}`}
            style={{ width: `${barWidth}%` }}
          />
        </div>

        {/* Micro Insight Strip */}
        <div className="mt-4 px-3 py-2 rounded-xl bg-surface-container-lowest/80 border border-white/[0.04] text-on-surface-variant text-label-sm font-heading flex items-center justify-between gap-2">
          <span className="truncate">{budget.insight || `Category: ${budget.category}`}</span>
          <span
            className={`shrink-0 text-xs font-semibold tabular-nums ${
              health.key === 'over' ? 'text-rose' : 'text-on-surface'
            }`}
          >
            {health.key === 'over'
              ? `+${formatINR(health.diff)}`
              : `${formatINR(health.diff)} left`}
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-2 flex items-center justify-between gap-2 text-on-surface-variant font-heading text-label-sm">
        <span className="truncate">{budget.footerNote || 'Monthly ceiling'}</span>
        <div className="flex items-center gap-2 shrink-0">
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(budget._id)}
              aria-label={`Delete ${budget.category} budget`}
              className="p-1.5 rounded-lg text-outline hover:text-rose hover:bg-rose/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onAdjust(budget)}
            className="text-on-surface hover:text-primary transition-colors inline-flex items-center gap-1 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald/50 rounded-md px-1"
          >
            <span>Adjust Limit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
