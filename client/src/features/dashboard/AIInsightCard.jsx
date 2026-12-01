import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, SlidersHorizontal, Check, ArrowRight } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export default function AIInsightCard({ insight }) {
  const [applied, setApplied] = useState(false);

  if (!insight) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      className="relative rounded-xl p-5 lg:p-6 bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container overflow-hidden shadow-ai-aura border border-secondary/25"
    >
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-secondary/15 blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-secondary-container/40 flex items-center justify-center text-secondary">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-heading text-label-md text-secondary font-bold tracking-tight">
            {insight.title}
          </span>
        </div>
        <span className="text-[11px] text-on-surface-variant font-heading">{insight.timestamp}</span>
      </div>

      <p className="font-body text-body-md text-on-surface relative z-10 leading-relaxed mb-4">
        Your dining expenditure on{' '}
        <strong className="text-secondary font-semibold">{insight.highlightMerchant}</strong>{' '}
        escalated by <strong>+{insight.spikePct}%</strong> this week. Implementing a weekend cap of{' '}
        <span className="text-primary font-heading font-semibold tabular-nums">
          {formatINR(insight.suggestedCap)}
        </span>{' '}
        will protect your target <strong>{insight.targetSavingsPct}%</strong> net savings rate.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 relative z-10">
        <button
          type="button"
          onClick={() => setApplied((prev) => !prev)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-heading text-label-md transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-secondary/60 ${
            applied
              ? 'bg-primary-container text-on-primary-container'
              : 'bg-secondary-container text-on-surface hover:bg-secondary-container/80'
          }`}
        >
          <span>{applied ? 'Dining Cap Applied' : insight.ctaLabel}</span>
          {applied ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <SlidersHorizontal className="w-4 h-4" />
          )}
        </button>

        <Link
          to="/ai-insights"
          className="text-secondary hover:text-on-surface font-heading text-label-sm flex items-center gap-1 transition-colors"
        >
          <span>{insight.moreCount} more recommendations</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.section>
  );
}
