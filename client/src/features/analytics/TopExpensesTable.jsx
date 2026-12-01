import { Link } from 'react-router-dom';
import {
  Home,
  Utensils,
  TrendingUp,
  ShieldCheck,
  Laptop,
  ChevronRight,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';

const ICON_MAP = {
  Rent: { icon: Home, tone: 'text-primary' },
  Food: { icon: Utensils, tone: 'text-tertiary' },
  Other: { icon: TrendingUp, tone: 'text-primary' },
  Health: { icon: ShieldCheck, tone: 'text-secondary' },
  Shopping: { icon: Laptop, tone: 'text-on-surface' },
};

export default function TopExpensesTable({ items = [] }) {
  const combinedShare = items.reduce((sum, item) => sum + item.sharePct, 0);

  return (
    <section className="rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h3 className="font-heading text-headline-md font-bold text-on-surface">
            Top 5 Expenses This Month
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-heading text-[11px] tabular-nums">
            {combinedShare.toFixed(1)}% Outflow Core
          </span>
        </div>

        <Link
          to="/transactions"
          className="text-primary hover:text-primary-fixed-dim font-heading text-label-sm flex items-center gap-0.5 transition-colors"
        >
          <span>View All</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        {items.length === 0 ? (
          <p className="text-body-md text-on-surface-variant py-6 text-center">
            No expenses recorded for this month yet.
          </p>
        ) : (
          <table className="w-full text-left min-w-[540px]">
          <thead>
            <tr className="text-on-surface-variant font-heading text-label-sm border-b border-surface-container-highest">
              <th className="py-2.5 font-medium">Recipient / Context</th>
              <th className="py-2.5 font-medium">Category</th>
              <th className="py-2.5 font-medium">Channel</th>
              <th className="py-2.5 font-medium text-right">Amount (₹)</th>
              <th className="py-2.5 font-medium text-right">Burn Share</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-high font-body text-body-md">
            {items.map((row) => {
              const meta = ICON_MAP[row.category] || ICON_MAP.Shopping;
              const Icon = meta.icon;
              const isHighShare = row.sharePct >= 14;

              return (
                <tr key={row._id} className="hover:bg-surface-container-high/40 transition-colors">
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 ${meta.tone}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-heading text-label-md text-on-surface font-semibold truncate">
                          {row.title}
                        </div>
                        <div className="text-xs text-on-surface-variant truncate">{row.meta}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-2">
                    <span
                      className={`px-2.5 py-1 rounded-full font-heading text-label-sm ${
                        row.category === 'Food'
                          ? 'bg-tertiary-container/20 text-tertiary'
                          : row.category === 'Other'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-surface-container-high text-on-surface'
                      }`}
                    >
                      {row.category}
                    </span>
                  </td>
                  <td className="py-3 pr-2 font-heading text-label-sm text-on-surface-variant whitespace-nowrap">
                    {row.channel}
                  </td>
                  <td
                    className={`py-3 text-right font-heading text-tabular-md font-bold tabular-nums whitespace-nowrap ${
                      row.category === 'Food' ? 'text-tertiary' : 'text-on-surface'
                    }`}
                  >
                    {formatINR(row.amount)}
                  </td>
                  <td className="py-3 text-right pl-2">
                    <span
                      className={`px-2 py-0.5 rounded-full font-heading text-label-sm font-semibold tabular-nums ${
                        isHighShare
                          ? 'bg-tertiary/10 text-tertiary'
                          : row.category === 'Other'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {row.sharePct.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
