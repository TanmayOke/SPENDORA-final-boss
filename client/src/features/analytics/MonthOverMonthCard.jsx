import { ArrowLeftRight, ArrowUp, ArrowDown } from 'lucide-react';

export default function MonthOverMonthCard({ items = [] }) {
  return (
    <section className="rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-headline-md font-bold text-on-surface">
            Category Velocity Drift
          </h3>
          <p className="font-body text-sm text-on-surface-variant">
            October vs. November shift
          </p>
        </div>
        <ArrowLeftRight className="w-5 h-5 text-on-surface-variant shrink-0" />
      </div>

      <div className="flex flex-col divide-y divide-surface-container-high">
        {items.length === 0 ? (
          <p className="text-body-md text-on-surface-variant py-4 text-center">
            Log transactions across two months to compare velocity.
          </p>
        ) : (
          items.map((item) => {
            const isUp = item.tone === 'rose';
            const isDown = item.tone === 'emerald';
            const pillClass = isUp
              ? 'bg-tertiary/10 text-tertiary'
              : isDown
              ? 'bg-primary/10 text-primary'
              : 'bg-surface-container-high text-on-surface-variant';
            const noteClass = isUp
              ? 'text-tertiary'
              : isDown
              ? 'text-primary'
              : 'text-on-surface-variant';

            return (
              <div
                key={item.category}
                className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-heading text-label-md text-on-surface font-semibold truncate">
                    {item.category}
                  </div>
                  <div className={`text-xs truncate ${noteClass}`}>{item.note}</div>
                </div>

                <span
                  className={`inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full font-heading text-label-sm font-bold tabular-nums shrink-0 ${pillClass}`}
                >
                  {item.deltaPct > 0 && <ArrowUp className="w-3.5 h-3.5" />}
                  {item.deltaPct < 0 && <ArrowDown className="w-3.5 h-3.5" />}
                  <span>
                    {item.deltaPct === 0
                      ? '±0.0%'
                      : `${item.deltaPct > 0 ? '+' : ''}${item.deltaPct.toFixed(1)}%`}
                  </span>
                </span>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
