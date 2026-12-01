import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Utensils,
  TrendingUp,
  Repeat,
  ShieldCheck,
  Check,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';

const TONE_MAP = {
  rose: {
    icon: Utensils,
    iconBg: 'bg-tertiary-container/20 text-tertiary',
    eyebrow: 'text-tertiary',
    impact: 'bg-primary/10 text-primary',
    cta: 'bg-primary-container hover:bg-emerald-bright text-on-primary-container',
  },
  violet: {
    icon: TrendingUp,
    iconBg: 'bg-secondary-container/25 text-secondary',
    eyebrow: 'text-secondary',
    impact: 'bg-secondary-container/30 text-secondary',
    cta: 'bg-gradient-to-r from-secondary-container to-secondary-container/80 text-on-surface hover:brightness-110',
  },
  neutral: {
    icon: Repeat,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    eyebrow: 'text-on-surface-variant',
    impact: 'bg-primary/10 text-primary',
    cta: 'bg-surface-container-high hover:bg-surface-bright text-on-surface',
  },
  emerald: {
    icon: ShieldCheck,
    iconBg: 'bg-primary-container/20 text-primary',
    eyebrow: 'text-primary',
    impact: 'bg-primary/10 text-primary',
    cta: 'bg-primary-container hover:bg-emerald-bright text-on-primary-container',
  },
};

export default function InsightCard({ insight, applied, onApply, index = 0 }) {
  const tone = TONE_MAP[insight.tone] || TONE_MAP.neutral;
  const Icon = tone.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card hover:border-white/[0.13] transition-all flex flex-col gap-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tone.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap font-heading text-label-sm">
              <span className={`uppercase tracking-wider font-semibold ${tone.eyebrow}`}>
                {insight.eyebrow}
              </span>
              <span className="text-on-surface-variant/40">•</span>
              <span className="text-on-surface-variant">{insight.subEyebrow}</span>
            </div>
            <h4 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight mt-0.5">
              {insight.title}
            </h4>
          </div>
        </div>

        <span
          className={`self-start shrink-0 px-3 py-1 rounded-full font-heading text-label-sm font-semibold tabular-nums ${tone.impact}`}
        >
          {insight.impactBadge}
        </span>
      </div>

      <p className="font-body text-body-md text-on-surface-variant sm:pl-[52px] leading-relaxed">
        {insight.detail}
      </p>

      {insight.progress && (
        <div className="sm:pl-[52px] flex flex-col gap-1.5">
          <div className="flex justify-between font-heading text-label-sm tabular-nums">
            <span className="text-on-surface-variant">{insight.progress.label}</span>
            <span className="text-tertiary font-medium">{insight.progress.statusText}</span>
          </div>
          <div className="h-2 w-full bg-surface-container-lowest rounded-full overflow-hidden flex">
            <div className="h-full bg-primary" style={{ width: `${insight.progress.basePct}%` }} />
            <div className="h-full bg-tertiary" style={{ width: `${insight.progress.overPct}%` }} />
          </div>
        </div>
      )}

      <div className="sm:pl-[52px] pt-1 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => onApply(insight._id)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-heading text-label-md font-semibold transition-all ${
            applied
              ? 'bg-primary/15 text-primary border border-primary/30'
              : tone.cta
          }`}
        >
          {applied ? (
            <>
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>{insight.appliedLabel || 'Action Applied'}</span>
            </>
          ) : (
            <>
              <SlidersHorizontal className="w-4 h-4" />
              <span>{insight.actionLabel}</span>
            </>
          )}
        </button>

        {insight.secondaryTo && (
          <Link
            to={insight.secondaryTo}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-heading text-label-md transition-colors"
          >
            <span>{insight.secondaryLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
