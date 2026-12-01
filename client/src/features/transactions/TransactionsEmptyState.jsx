import { ReceiptText, Plus, RotateCcw } from 'lucide-react';

export default function TransactionsEmptyState({
  hasFilters,
  onResetFilters,
  onOpenAdd,
}) {
  return (
    <div className="rounded-xl bg-surface-container-low border border-white/[0.06] shadow-card p-10 flex flex-col items-center text-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-surface-container-high border border-white/[0.08] text-primary flex items-center justify-center">
        <ReceiptText className="w-6 h-6" />
      </div>

      <div className="flex flex-col gap-1 max-w-md">
        <h2 className="font-heading text-headline-md text-on-surface font-semibold">
          {hasFilters ? 'No matching transactions' : 'Your ledger is empty'}
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          {hasFilters
            ? 'Try adjusting your search keywords, category, or date range filters.'
            : 'Add your first income or expense entry to start tracking your cashflow in INR.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {hasFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container-high hover:bg-highlight border border-white/[0.08] text-on-surface font-heading text-label-md transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-primary" />
            <span>Clear filters</span>
          </button>
        )}
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md shadow-emerald-cta transition-colors"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Transaction</span>
        </button>
      </div>
    </div>
  );
}
