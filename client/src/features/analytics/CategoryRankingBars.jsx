import {
  Home,
  Utensils,
  TrendingUp,
  Zap,
  Car,
  ShoppingBag,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';

const CATEGORY_ICON = {
  Rent: Home,
  Food: Utensils,
  Other: TrendingUp,
  Bills: Zap,
  Transport: Car,
  Shopping: ShoppingBag,
};

export default function CategoryRankingBars({ categories = [], monthName = 'November' }) {
  const total = categories.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-heading text-headline-md font-bold text-on-surface">
            Spending by Category
          </h3>
          <p className="font-body text-sm text-on-surface-variant">
            Ranked distribution for {monthName}
          </p>
        </div>
        <span className="font-heading text-tabular-sm font-semibold text-primary tabular-nums shrink-0">
          {formatINR(total)} total
        </span>
      </div>

      <div className="flex flex-col gap-4 pt-1">
        {categories.length === 0 ? (
          <p className="text-body-md text-on-surface-variant py-4 text-center">
            No expenses categorized in {monthName}.
          </p>
        ) : (
          categories.map((item) => {
            const Icon = CATEGORY_ICON[item.category] || ShoppingBag;
            return (
              <div key={item.label} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 font-heading text-label-md">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        item.capBreached ? 'text-tertiary' : 'text-primary'
                      }`}
                    />
                    <span className="text-on-surface font-semibold truncate">{item.label}</span>
                    {item.capBreached && (
                      <span className="px-1.5 py-0.5 rounded bg-tertiary/10 text-tertiary text-[10px] font-bold shrink-0">
                        Cap Breached
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span
                      className={`font-heading text-tabular-sm font-bold ${
                        item.capBreached ? 'text-tertiary' : 'text-on-surface'
                      }`}
                    >
                      {formatINR(item.amount)}
                    </span>
                    <span
                      className={`text-xs ${
                        item.capBreached ? 'text-tertiary' : 'text-on-surface-variant'
                      }`}
                    >
                      ({item.pct.toFixed(1)}%)
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.barClass}`}
                    style={{ width: `${Math.min(100, item.pct)}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
