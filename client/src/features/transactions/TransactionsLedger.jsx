import {
  Utensils,
  Car,
  ShoppingBag,
  Wifi,
  Home,
  HeartPulse,
  GraduationCap,
  Film,
  Landmark,
  Layers,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';

const CATEGORY_STYLE = {
  Food: { icon: Utensils, iconBg: 'bg-tertiary-container/15 text-tertiary', pill: 'bg-tertiary-container/15 text-tertiary', dot: 'bg-tertiary' },
  Transport: { icon: Car, iconBg: 'bg-secondary-container/25 text-secondary', pill: 'bg-secondary-container/25 text-secondary', dot: 'bg-secondary' },
  Shopping: { icon: ShoppingBag, iconBg: 'bg-primary/10 text-primary-fixed', pill: 'bg-surface-container text-primary-fixed', dot: 'bg-primary-fixed' },
  Bills: { icon: Wifi, iconBg: 'bg-surface-container-highest text-secondary', pill: 'bg-surface-container text-secondary', dot: 'bg-secondary' },
  Rent: { icon: Home, iconBg: 'bg-tertiary-container/15 text-tertiary', pill: 'bg-tertiary-container/15 text-tertiary', dot: 'bg-tertiary' },
  Health: { icon: HeartPulse, iconBg: 'bg-primary/10 text-primary', pill: 'bg-primary/15 text-primary', dot: 'bg-primary' },
  Education: { icon: GraduationCap, iconBg: 'bg-secondary-container/25 text-secondary', pill: 'bg-secondary-container/25 text-secondary', dot: 'bg-secondary' },
  Entertainment: { icon: Film, iconBg: 'bg-tertiary-container/15 text-tertiary', pill: 'bg-tertiary-container/15 text-tertiary', dot: 'bg-tertiary' },
  Salary: { icon: Landmark, iconBg: 'bg-primary-container text-on-primary-container', pill: 'bg-primary/15 text-primary', dot: 'bg-primary' },
  Other: { icon: Layers, iconBg: 'bg-primary/10 text-primary', pill: 'bg-primary/15 text-primary', dot: 'bg-primary' },
};

function formatDateHeading(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
}

function formatTimeLabel(isoDate) {
  const dt = new Date(isoDate);
  if (Number.isNaN(dt.getTime())) return '';
  return dt.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function groupByDate(items) {
  const map = new Map();
  for (const tx of items) {
    const key = tx.date.slice(0, 10);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(tx);
  }
  return Array.from(map.entries()).map(([dateKey, rows]) => {
    const net = rows.reduce(
      (sum, row) => sum + (row.type === 'income' ? row.amount : -row.amount),
      0
    );
    return { dateKey, rows, net };
  });
}

export default function TransactionsLedger({
  transactions = [],
  totalFiltered = 0,
  page = 1,
  pageSize = 8,
  onPageChange,
  onEdit,
  onRequestDelete,
}) {
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const startIdx = (page - 1) * pageSize;
  const pageItems = transactions.slice(startIdx, startIdx + pageSize);
  const groups = groupByDate(pageItems);

  const rangeStart = totalFiltered === 0 ? 0 : startIdx + 1;
  const rangeEnd = Math.min(startIdx + pageSize, totalFiltered);

  return (
    <div className="rounded-xl bg-surface-container-low border border-white/[0.06] shadow-card overflow-hidden flex flex-col">
      {/* Table Headings */}
      <div className="hidden sm:grid grid-cols-12 gap-3 px-4 lg:px-5 py-3 bg-surface-container text-outline font-heading text-label-sm select-none border-b border-white/[0.06]">
        <div className="col-span-5">Merchant &amp; Description</div>
        <div className="col-span-3">Category</div>
        <div className="col-span-2">Payment Method</div>
        <div className="col-span-2 text-right">Amount</div>
      </div>

      {/* Grouped Rows */}
      {groups.map(({ dateKey, rows, net }) => {
        const isPositiveDay = net >= 0;
        return (
          <div key={dateKey} className="flex flex-col">
            {/* Sticky Date Group Header */}
            <div className="px-4 lg:px-5 py-2.5 bg-surface-container-high/90 border-y border-white/[0.05] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isPositiveDay ? 'bg-primary' : 'bg-outline'
                  }`}
                />
                <span className="font-heading text-label-md text-on-surface font-bold">
                  {formatDateHeading(dateKey)}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-surface-container text-outline font-heading text-label-sm">
                  {rows.length} {rows.length === 1 ? 'transaction' : 'transactions'}
                </span>
              </div>

              <div
                className={`flex items-center gap-1.5 font-heading text-tabular-sm tabular-nums ${
                  isPositiveDay ? 'text-primary' : 'text-tertiary'
                }`}
              >
                <span className="text-outline">
                  {isPositiveDay ? 'Daily Inflow:' : 'Daily Outflow:'}
                </span>
                <span className="font-semibold">
                  {formatINR(net, { decimals: 2, signed: true })}
                </span>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/[0.04]">
              {rows.map((tx) => {
                const style = CATEGORY_STYLE[tx.category] || CATEGORY_STYLE.Other;
                const Icon = style.icon;
                const isIncome = tx.type === 'income';

                return (
                  <div
                    key={tx._id}
                    className={`group grid grid-cols-12 gap-3 px-4 lg:px-5 py-3.5 items-center hover:bg-surface-container/70 transition-colors ${
                      isIncome ? 'bg-primary/[0.04]' : ''
                    }`}
                  >
                    {/* Merchant & Description */}
                    <div className="col-span-8 sm:col-span-5 flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center ${style.iconBg}`}
                      >
                        <Icon className="w-[18px] h-[18px]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-heading text-label-md text-on-surface font-semibold truncate group-hover:text-primary transition-colors">
                          {tx.title || tx.note || tx.category}
                        </span>
                        <span className="font-body text-xs text-on-surface-variant truncate">
                          {tx.note}
                        </span>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="hidden sm:flex col-span-3 items-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-heading text-label-sm ${style.pill}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                        <span>{tx.category}</span>
                      </span>
                    </div>

                    {/* Payment Method */}
                    <div className="hidden sm:flex col-span-2 flex-col min-w-0">
                      <span className="font-body text-body-md text-on-surface truncate">
                        {tx.paymentMethod}
                      </span>
                      {tx.paymentMeta && (
                        <span className="font-heading text-label-sm text-outline truncate">
                          {tx.paymentMeta}
                        </span>
                      )}
                    </div>

                    {/* Amount & Actions */}
                    <div className="col-span-4 sm:col-span-2 flex items-center justify-end gap-2">
                      <div className="text-right min-w-0">
                        <div
                          className={`font-heading text-tabular-md tabular-nums font-semibold ${
                            isIncome ? 'text-primary font-bold' : 'text-tertiary'
                          }`}
                        >
                          {formatINR(isIncome ? tx.amount : -tx.amount, {
                            decimals: 2,
                            signed: true,
                          })}
                        </div>
                        <div className="text-[11px] text-outline font-heading">
                          {formatTimeLabel(tx.date)}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => onEdit(tx)}
                          aria-label={`Edit ${tx.title || tx.note}`}
                          title="Edit transaction"
                          className="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-surface-bright flex items-center justify-center text-on-surface transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestDelete(tx)}
                          aria-label={`Delete ${tx.title || tx.note}`}
                          title="Delete transaction"
                          className="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-error-container/50 flex items-center justify-center text-tertiary transition-colors focus:outline-none focus:ring-2 focus:ring-rose/50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Pagination Footer */}
      <div className="px-4 lg:px-5 py-3.5 bg-surface-container border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-heading text-label-sm text-on-surface-variant tabular-nums">
          Showing <span className="font-semibold text-on-surface">{rangeStart}–{rangeEnd}</span> of{' '}
          <span className="font-semibold text-on-surface">{totalFiltered}</span> transactions
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container-highest disabled:opacity-40 disabled:pointer-events-none text-outline hover:text-on-surface flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`w-8 h-8 rounded-lg font-heading text-label-sm transition-colors ${
                p === page
                  ? 'bg-primary text-on-primary font-bold shadow-sm'
                  : 'bg-surface-container-low hover:bg-surface-container-highest text-on-surface'
              }`}
            >
              {p}
            </button>
          ))}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container-highest disabled:opacity-40 disabled:pointer-events-none text-outline hover:text-on-surface flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
