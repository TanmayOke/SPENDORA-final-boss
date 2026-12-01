import { formatINR } from '../../utils/formatters';
import { getBudgetHealth } from './mockBudgetsData';

export default function BudgetSummaryBar({ budgets = [] }) {
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const totalCeiling = budgets.reduce((sum, b) => sum + b.limit, 0);
  const remaining = totalCeiling - totalSpent;
  const pct = totalCeiling > 0 ? (totalSpent / totalCeiling) * 100 : 0;
  const clampedPct = Math.min(100, Math.max(0, pct));

  const counts = budgets.reduce(
    (acc, b) => {
      const { key } = getBudgetHealth(b.spent, b.limit);
      acc[key] += 1;
      return acc;
    },
    { ok: 0, near: 0, over: 0 }
  );

  const barTone =
    pct >= 100 ? 'bg-rose' : pct >= 80 ? 'bg-amber' : 'bg-primary';

  return (
    <section className="rounded-2xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Totals */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-on-surface-variant font-heading text-label-sm uppercase tracking-wider">
              Total Monthly Ceiling
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-heading text-label-sm inline-flex items-center gap-1.5 ${
                remaining >= 0
                  ? 'bg-primary/10 text-primary'
                  : 'bg-rose/15 text-rose'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  remaining >= 0 ? 'bg-primary animate-pulse' : 'bg-rose'
                }`}
              />
              {remaining >= 0 ? 'On Track' : 'Over Ceiling'}
            </span>
          </div>

          <div className="flex items-baseline gap-2 flex-wrap tabular-nums">
            <span className="font-heading text-headline-lg font-bold text-on-surface tracking-tight">
              {formatINR(totalSpent)}
            </span>
            <span className="text-on-surface-variant font-heading text-tabular-md">
              / {formatINR(totalCeiling)}
            </span>
          </div>

          <p className="text-on-surface-variant font-body text-body-md">
            {remaining >= 0 ? (
              <>
                Available headroom:{' '}
                <span className="text-on-surface font-semibold tabular-nums">
                  {formatINR(remaining)}
                </span>{' '}
                across {budgets.length} categories.
              </>
            ) : (
              <>
                Exceeded total allocation by{' '}
                <span className="text-rose font-semibold tabular-nums">
                  {formatINR(Math.abs(remaining))}
                </span>
                .
              </>
            )}
          </p>
        </div>

        {/* Middle: Utilisation Bar */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="flex justify-between items-center text-label-sm font-heading text-on-surface-variant tabular-nums">
            <span>Overall Utilisation ({pct.toFixed(1)}%)</span>
            <span className={remaining >= 0 ? 'text-primary font-semibold' : 'text-rose font-semibold'}>
              {remaining >= 0
                ? `Remaining: ${formatINR(remaining)}`
                : `Over: ${formatINR(Math.abs(remaining))}`}
            </span>
          </div>
          <div className="w-full h-3.5 rounded-full bg-surface-container-lowest p-0.5 overflow-hidden border border-white/[0.05]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${barTone}`}
              style={{ width: `${clampedPct}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[11px] font-heading text-on-surface-variant/75">
            <span>Cycle Start</span>
            <span>Caution Threshold: 80%</span>
            <span>Month Close</span>
          </div>
        </div>

        {/* Right: Category Health Counters */}
        <div className="lg:col-span-3 flex flex-col gap-2.5 bg-surface-container-low/80 border border-white/[0.05] p-3.5 rounded-xl font-heading text-label-sm">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              On track (&lt;80%)
            </span>
            <span className="text-on-surface font-bold tabular-nums">
              {counts.ok} {counts.ok === 1 ? 'category' : 'categories'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber" />
              Near limit (80%+)
            </span>
            <span className="text-amber font-bold tabular-nums">
              {counts.near} {counts.near === 1 ? 'category' : 'categories'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose" />
              Over (100%+)
            </span>
            <span className="text-rose font-bold tabular-nums">
              {counts.over} {counts.over === 1 ? 'category' : 'categories'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
