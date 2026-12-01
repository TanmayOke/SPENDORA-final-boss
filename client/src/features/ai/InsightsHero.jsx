import { Sparkles, Wand2, Clock } from 'lucide-react';
import { formatMonthLabel } from '../../utils/formatters';

export default function InsightsHero({
  selectedMonth,
  insightCount,
  lastUpdated,
  generating,
  onGenerate,
}) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-surface-container border border-secondary/20 p-5 lg:p-6 shadow-ai-aura">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/30 text-secondary font-heading text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span>Spendora Sentinel • Autonomous Engine</span>
          </span>
          <span className="font-heading text-label-sm text-on-surface-variant">
            Monthly Intelligence • {formatMonthLabel(selectedMonth)}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 max-w-2xl">
          <h2 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold tracking-tight">
            You have {insightCount} high-impact optimizations available.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Based on your {formatMonthLabel(selectedMonth)} cashflow summary, your savings retention is pacing{' '}
            <span className="text-primary font-semibold">+₹14,200</span> ahead of target. Activating these recommendations boosts your year-end{' '}
            <span className="text-on-surface font-medium">Kyoto Travel SIP</span> by{' '}
            <span className="text-primary font-semibold tabular-nums">₹18,000</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-3 px-4 rounded-xl bg-surface-container-low border border-white/[0.06]">
          <div className="flex flex-col">
            <span className="font-heading text-label-sm text-on-surface-variant">Engine Confidence</span>
            <div className="flex items-baseline gap-1.5 mt-0.5 tabular-nums">
              <span className="font-heading text-headline-md text-primary font-semibold">99.4%</span>
              <span className="text-label-sm text-primary/80">calibrated</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-label-sm text-on-surface-variant">Projected Net Savings</span>
            <div className="flex items-baseline gap-1.5 mt-0.5 tabular-nums">
              <span className="font-heading text-headline-md text-on-surface font-semibold">₹1,76,580</span>
              <span className="text-label-sm text-primary">(+8.2%)</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-label-sm text-on-surface-variant">Flagged Anomalies</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="font-heading text-headline-md text-tertiary font-semibold">1 Urgent</span>
              <span className="text-label-sm text-on-surface-variant">in dining</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={generating}
            onClick={onGenerate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-secondary-container to-primary-container text-on-surface font-heading text-label-md font-semibold shadow-md hover:brightness-110 active:scale-[0.99] disabled:opacity-60 transition-all"
          >
            {generating ? (
              <Sparkles className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            <span>{generating ? 'Generating Fresh Audit...' : 'Generate Fresh Audit'}</span>
          </button>

          <div className="flex items-center gap-1.5 font-heading text-label-sm text-on-surface-variant">
            <Clock className="w-4 h-4" />
            <span>Last updated {lastUpdated}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
