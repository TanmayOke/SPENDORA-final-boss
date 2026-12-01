import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Utensils,
  Landmark,
  Car,
  Home,
  Wifi,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  Film,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';

const CATEGORY_META = {
  Food: {
    icon: Utensils,
    iconBg: 'bg-secondary-container/25 text-secondary',
    chip: 'bg-secondary-container/30 text-secondary',
  },
  Salary: {
    icon: Landmark,
    iconBg: 'bg-primary/15 text-primary',
    chip: 'bg-primary/15 text-primary',
  },
  Transport: {
    icon: Car,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    chip: 'bg-surface-container-high text-on-surface-variant',
  },
  Rent: {
    icon: Home,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    chip: 'bg-surface-container-high text-on-surface-variant',
  },
  Bills: {
    icon: Wifi,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    chip: 'bg-surface-container-high text-on-surface-variant',
  },
  Shopping: {
    icon: ShoppingBag,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    chip: 'bg-surface-container-high text-on-surface-variant',
  },
  Health: {
    icon: HeartPulse,
    iconBg: 'bg-primary/10 text-primary',
    chip: 'bg-primary/15 text-primary',
  },
  Education: {
    icon: GraduationCap,
    iconBg: 'bg-secondary-container/25 text-secondary',
    chip: 'bg-secondary-container/30 text-secondary',
  },
  Entertainment: {
    icon: Film,
    iconBg: 'bg-tertiary-container/15 text-tertiary',
    chip: 'bg-tertiary-container/15 text-tertiary',
  },
  Other: {
    icon: Layers,
    iconBg: 'bg-surface-container-highest text-on-surface-variant',
    chip: 'bg-surface-container-high text-on-surface-variant',
  },
};

function formatTxDate(tx) {
  if (tx.dateLabel) return tx.dateLabel;
  if (!tx.date) return '';
  const dt = new Date(tx.date);
  if (Number.isNaN(dt.getTime())) return '';
  return dt.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RecentTransactions({ transactions = [], totalCount = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.25 }}
      className="lg:col-span-7 rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-5 lg:p-6 flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h2 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight">
            Recent Transactions
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-heading">
            {transactions.length} of {totalCount || transactions.length} settled
          </span>
        </div>

        <Link
          to="/transactions"
          className="text-primary hover:text-primary-fixed-dim font-heading text-label-sm flex items-center gap-1 transition-colors"
        >
          <span>View all ledger entries</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex flex-col divide-y divide-outline-variant/30">
        {transactions.map((tx) => {
          const meta = CATEGORY_META[tx.category] || CATEGORY_META.Shopping;
          const Icon = meta.icon;
          const isIncome = tx.type === 'income';
          const chipLabel = isIncome && tx.category === 'Salary' ? 'Income' : tx.category;

          return (
            <div
              key={tx._id}
              className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group hover:bg-surface-container-high/40 rounded-xl px-2 -mx-2 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBg}`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </div>

                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-label-md text-on-surface font-semibold truncate">
                      {tx.title || tx.note || tx.category}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-heading ${meta.chip}`}>
                      {chipLabel}
                    </span>
                  </div>
                  <span className="font-body text-label-sm text-on-surface-variant truncate">
                    {tx.note ? `${tx.note} • ` : ''}
                    {tx.paymentMethod}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <span
                  className={`font-heading text-tabular-md tabular-nums font-semibold ${
                    isIncome ? 'text-primary font-bold' : 'text-tertiary'
                  }`}
                >
                  {formatINR(isIncome ? tx.amount : -tx.amount, { decimals: 2, signed: true })}
                </span>
                <span className="text-[11px] text-on-surface-variant font-heading">
                  {formatTxDate(tx)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
