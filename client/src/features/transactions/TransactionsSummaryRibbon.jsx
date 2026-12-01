import { ArrowDownLeft, ArrowUpRight, Wallet, Plus } from 'lucide-react';
import { formatINR, formatMonthLabel } from '../../utils/formatters';

export default function TransactionsSummaryRibbon({
  selectedMonth,
  totalCount,
  totalInflow,
  totalOutflow,
  netCashflow,
  onOpenAdd,
}) {
  return (
    <section className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-heading text-label-sm text-primary uppercase tracking-wider">
            Settled &amp; Verified Ledger
          </span>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            Transactions &amp; Ledger
          </h1>
          <button
            type="button"
            onClick={onOpenAdd}
            className="sm:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary-container text-on-primary-container font-heading text-label-sm shadow-emerald-cta"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>New</span>
          </button>
        </div>
        <p className="font-body text-body-md text-on-surface-variant mt-0.5">
          Showing {totalCount} settled transactions • {formatMonthLabel(selectedMonth)} statement cycle
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-1.5 rounded-xl bg-surface-container-low border border-white/[0.06] shadow-card">
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-surface-container">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading text-label-sm text-on-surface-variant">Total Inflow</span>
            <span className="font-heading text-tabular-md text-primary font-semibold tabular-nums truncate">
              {formatINR(totalInflow, { decimals: 2, signed: true })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-surface-container">
          <div className="w-8 h-8 rounded-lg bg-tertiary-container/20 flex items-center justify-center text-tertiary shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading text-label-sm text-on-surface-variant">Total Outflow</span>
            <span className="font-heading text-tabular-md text-tertiary font-semibold tabular-nums truncate">
              {formatINR(-Math.abs(totalOutflow), { decimals: 2, signed: true })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-surface-container">
          <div className="w-8 h-8 rounded-lg bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
            <Wallet className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading text-label-sm text-on-surface-variant">Net Cashflow</span>
            <span
              className={`font-heading text-tabular-md font-semibold tabular-nums truncate ${
                netCashflow >= 0 ? 'text-on-surface' : 'text-tertiary'
              }`}
            >
              {formatINR(netCashflow, { decimals: 2, signed: true })}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
