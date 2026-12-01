import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export default function DeleteConfirmModal({ transaction, onCancel, onConfirm }) {
  useEffect(() => {
    if (!transaction) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [transaction, onCancel]);

  if (!transaction) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-tx-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl bg-surface-container border border-white/[0.08] p-6 shadow-popover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose/15 text-rose flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 id="delete-tx-title" className="font-heading text-headline-md text-on-surface font-semibold">
                Delete Transaction?
              </h2>
              <p className="font-body text-xs text-on-surface-variant">
                This removes the entry from your local ledger.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-high"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-xl bg-surface-container-low border border-white/[0.06] p-3.5 mb-5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-heading text-label-md text-on-surface font-semibold truncate">
              {transaction.title || transaction.note}
            </p>
            <p className="font-body text-xs text-on-surface-variant truncate">
              {transaction.category} • {transaction.paymentMethod}
            </p>
          </div>
          <span className="font-heading text-tabular-md text-tertiary font-semibold tabular-nums shrink-0">
            {formatINR(transaction.amount, { decimals: 2 })}
          </span>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-heading text-label-md transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(transaction._id)}
            className="px-4 py-2 rounded-xl bg-rose hover:bg-rose/90 text-white font-heading text-label-md font-semibold transition-colors"
          >
            Delete Entry
          </button>
        </div>
      </div>
    </div>
  );
}
