import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatINR } from '../../utils/formatters';

function getBudgetStatus(spent, limit) {
  const ratio = limit > 0 ? (spent / limit) * 100 : 0;
  if (ratio >= 100) {
    return {
      label: `${Math.round(ratio)}% Over`,
      pillClass: 'text-tertiary bg-tertiary/15',
      barClass: 'bg-tertiary',
      amountClass: 'text-tertiary',
      widthPct: 100,
    };
  }
  if (ratio >= 80) {
    return {
      label: 'Near Limit',
      pillClass: 'text-tertiary-container bg-tertiary-container/15',
      barClass: 'bg-tertiary-container',
      amountClass: 'text-on-surface',
      widthPct: Math.round(ratio),
    };
  }
  return {
    label: ratio >= 60 ? 'Healthy' : 'On Track',
    pillClass: 'text-primary bg-primary/15',
    barClass: ratio >= 60 ? 'bg-primary-container' : 'bg-primary',
    amountClass: 'text-on-surface',
    widthPct: Math.round(ratio),
  };
}

export default function BudgetProgress({ budgets }) {
  const { totalSpent = 0, totalCeiling = 0, items = [] } = budgets || {};
  const overallPct = totalCeiling > 0 ? ((totalSpent / totalCeiling) * 100).toFixed(1) : '0.0';

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-5 lg:p-6 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight">
          Category Thresholds
        </h2>
        <span className="text-label-sm font-heading text-on-surface-variant tabular-nums">
          {overallPct}% Spent
        </span>
      </div>

      <p className="font-body text-label-sm text-on-surface-variant -mt-2 tabular-nums">
        {formatINR(totalSpent)} used of {formatINR(totalCeiling)} monthly ceiling
      </p>

      <div className="flex flex-col gap-3.5 mt-1">
        {items.length === 0 ? (
          <div className="rounded-lg bg-surface-container-low border border-white/[0.06] p-4 flex items-center justify-between gap-3">
            <span className="font-body text-label-sm text-on-surface-variant">
              No monthly category budgets set yet.
            </span>
            <Link
              to="/budgets"
              className="font-heading text-label-sm text-primary hover:underline shrink-0"
            >
              Set budgets →
            </Link>
          </div>
        ) : (
          items.map((item) => {
            const status = getBudgetStatus(item.spent, item.limit);
            return (
              <div key={item.category} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center gap-2 text-label-sm font-heading">
                  <span className="text-on-surface font-medium truncate">{item.category}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[11px] px-1.5 py-0.5 rounded font-semibold ${status.pillClass}`}>
                      {status.label}
                    </span>
                    <span className={`tabular-nums ${status.amountClass}`}>
                      {formatINR(item.spent)} / {formatINR(item.limit)}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${status.barClass}`}
                    style={{ width: `${status.widthPct}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </motion.section>
  );
}
