import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Sparkles,
  Store,
  Calendar,
  CreditCard,
  Check,
  CheckCircle2,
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
} from 'lucide-react';
import {
  DEFAULT_CATEGORIES,
  PAYMENT_METHODS,
  guessCategoryFromNote,
} from './mockTransactionsData';

const CATEGORY_ICONS = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: Wifi,
  Rent: Home,
  Health: HeartPulse,
  Education: GraduationCap,
  Entertainment: Film,
  Salary: Landmark,
  Other: Layers,
};

function getDefaultFormState(editingTx) {
  if (editingTx) {
    const rawNote = editingTx.note || '';
    const [splitTitle, ...rest] = rawNote.includes(' — ')
      ? rawNote.split(' — ')
      : [editingTx.title || rawNote, ''];
    return {
      type: editingTx.type,
      amount: String(editingTx.amount),
      title: editingTx.title || splitTitle || '',
      note: rest.length ? rest.join(' — ') : editingTx.title ? rawNote : '',
      category: editingTx.category || 'Food',
      date: editingTx.date ? new Date(editingTx.date).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
      paymentMethod: editingTx.paymentMethod || PAYMENT_METHODS[0],
    };
  }
  return {
    type: 'expense',
    amount: '',
    title: '',
    note: '',
    category: 'Food',
    date: new Date().toISOString().slice(0, 16),
    paymentMethod: PAYMENT_METHODS[0],
  };
}

export default function TransactionSlideOver({
  open,
  editingTx,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() => getDefaultFormState(editingTx));
  const [errors, setErrors] = useState({});
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiThinking, setAiThinking] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(getDefaultFormState(editingTx));
      setErrors({});
      setAiSuggestion(null);
      setAiThinking(false);
    }
  }, [open, editingTx]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleAiSuggest = () => {
    const query = `${form.title} ${form.note}`.trim();
    if (!query) {
      setErrors((prev) => ({
        ...prev,
        note: 'Enter a merchant or note first for AI category suggestion.',
      }));
      return;
    }
    setAiThinking(true);
    setTimeout(() => {
      const suggested = guessCategoryFromNote(query, form.type);
      setAiSuggestion(suggested);
      setAiThinking(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const parsedAmount = Number(String(form.amount).replace(/,/g, ''));
    if (!parsedAmount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than ₹0.';
    }
    if (!form.title.trim() && !form.note.trim()) {
      nextErrors.note = 'Add a merchant name or short note.';
    }
    if (!form.date) {
      nextErrors.date = 'Select a date and time.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const combinedNote =
      form.title.trim() && form.note.trim() && form.note.trim() !== form.title.trim()
        ? `${form.title.trim()} — ${form.note.trim()}`
        : form.title.trim() || form.note.trim();

    onSave({
      ...(editingTx || {}),
      type: form.type,
      amount: Math.round(parsedAmount * 100) / 100,
      category: form.category,
      note: combinedNote,
      date: new Date(form.date).toISOString(),
      paymentMethod: form.paymentMethod,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tx-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full max-w-[460px] h-full bg-surface-container border-l border-white/[0.08] shadow-2xl overflow-y-auto p-6 flex flex-col gap-5"
          >
            {/* Ambient Violet Corner Glow */}
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-secondary-container/25 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="flex items-start justify-between relative z-10">
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/30 text-secondary font-heading text-label-sm mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Spendora Assistant</span>
                </span>
                <h2 id="tx-drawer-title" className="font-heading text-headline-md text-on-surface font-bold">
                  {editingTx ? 'Edit Transaction' : 'New Transaction'}
                </h2>
                <p className="font-body text-xs text-on-surface-variant mt-0.5">
                  {editingTx
                    ? 'Update amount, category, or ledger metadata'
                    : 'Add a manual ledger entry or let AI suggest a category'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slide-over"
                className="w-8 h-8 rounded-xl bg-surface-container-high hover:bg-surface-bright text-outline hover:text-on-surface flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1 relative z-10">
              {/* Segmented Type Selector */}
              <div className="p-1 rounded-xl bg-surface-container-lowest grid grid-cols-2 gap-1 border border-white/[0.06]">
                {[
                  { id: 'expense', label: 'Expense', dot: 'bg-tertiary', activeText: 'text-tertiary' },
                  { id: 'income', label: 'Income', dot: 'bg-primary', activeText: 'text-primary' },
                ].map((opt) => {
                  const active = form.type === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          type: opt.id,
                          category: opt.id === 'income' ? 'Salary' : prev.category === 'Salary' ? 'Food' : prev.category,
                        }))
                      }
                      className={`py-2 rounded-lg font-heading text-label-md flex items-center justify-center gap-1.5 transition-all ${
                        active
                          ? `bg-surface-container-high ${opt.activeText} shadow-sm`
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Amount Input */}
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-white/[0.07] focus-within:border-emerald transition-colors">
                <label
                  htmlFor="tx-amount"
                  className="font-heading text-label-sm text-outline uppercase tracking-wider block mb-1"
                >
                  Transaction Amount
                </label>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-display-mobile text-outline select-none">₹</span>
                  <input
                    id="tx-amount"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, amount: e.target.value }));
                      setErrors((prev) => ({ ...prev, amount: undefined }));
                    }}
                    className="w-full bg-transparent font-heading text-display-mobile text-on-surface font-bold tabular-nums focus:outline-none placeholder:text-outline/50"
                  />
                </div>
                {errors.amount && (
                  <p className="text-xs text-tertiary mt-1.5 font-body">{errors.amount}</p>
                )}
              </div>

              {/* Merchant Title */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="tx-title" className="font-heading text-label-sm text-on-surface-variant">
                  Merchant / Title
                </label>
                <div className="relative">
                  <Store className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="tx-title"
                    type="text"
                    placeholder="e.g. Blue Tokai, Swiggy, Uber..."
                    value={form.title}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, title: e.target.value }));
                      setErrors((prev) => ({ ...prev, note: undefined }));
                    }}
                    className="w-full h-11 pl-10 pr-3 rounded-xl bg-surface-container-lowest border border-white/[0.07] text-on-surface font-body text-body-md focus:outline-none focus:border-emerald"
                  />
                </div>
              </div>

              {/* Note + AI Sparkle Placeholder Button */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="tx-note" className="font-heading text-label-sm text-on-surface-variant">
                    Note / Description
                  </label>
                  <button
                    type="button"
                    onClick={handleAiSuggest}
                    disabled={aiThinking}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-secondary-container/35 to-primary/20 border border-secondary/35 text-secondary hover:text-on-surface font-heading text-[11px] transition-all focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  >
                    <Sparkles className={`w-3 h-3 ${aiThinking ? 'animate-spin' : ''}`} />
                    <span>{aiThinking ? 'Analyzing...' : 'AI Categorize'}</span>
                  </button>
                </div>
                <input
                  id="tx-note"
                  type="text"
                  placeholder="Dinner with team, Airport cab, Monthly rent..."
                  value={form.note}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, note: e.target.value }));
                    setErrors((prev) => ({ ...prev, note: undefined }));
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.07] text-on-surface font-body text-body-md focus:outline-none focus:border-emerald"
                />
                {errors.note && (
                  <p className="text-xs text-tertiary font-body">{errors.note}</p>
                )}
              </div>

              {/* AI Suggestion Banner */}
              {aiSuggestion && (
                <div className="p-3 rounded-xl bg-gradient-to-r from-secondary-container/25 to-primary/10 border border-secondary/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-secondary-container/40 flex items-center justify-center text-secondary shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-heading text-label-sm text-secondary font-bold truncate">
                        Spendora AI Suggestion
                      </span>
                      <span className="font-body text-xs text-on-surface-variant truncate">
                        Suggested category: <strong className="text-on-surface">{aiSuggestion}</strong>
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, category: aiSuggestion }));
                      setAiSuggestion(null);
                    }}
                    className="px-3 py-1 rounded-lg bg-primary-container text-on-primary-container font-heading text-label-sm font-semibold hover:bg-emerald-bright transition-colors shrink-0"
                  >
                    Apply
                  </button>
                </div>
              )}

              {/* Category Chips */}
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-label-sm text-on-surface-variant">
                  Assigned Category
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {DEFAULT_CATEGORIES.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat] || Layers;
                    const selected = form.category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                        className={`h-10 px-3 rounded-xl flex items-center gap-2 font-heading text-label-sm transition-all border ${
                          selected
                            ? 'bg-surface-container-high border-emerald/40 text-primary shadow-sm'
                            : 'bg-surface-container-lowest border-white/[0.05] text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${selected ? 'text-primary' : 'text-outline'}`} />
                        <span className="truncate">{cat}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-primary ml-auto shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Payment Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="tx-date" className="font-heading text-label-sm text-on-surface-variant">
                    Date &amp; Time
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="tx-date"
                      type="datetime-local"
                      value={form.date}
                      onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                      className="w-full h-10 pl-9 pr-2 rounded-xl bg-surface-container-lowest border border-white/[0.07] text-on-surface font-heading text-xs focus:outline-none focus:border-emerald [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="tx-method" className="font-heading text-label-sm text-on-surface-variant">
                    Payment Method
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="tx-method"
                      value={form.paymentMethod}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))
                      }
                      className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface-container-lowest border border-white/[0.07] text-on-surface font-heading text-xs focus:outline-none focus:border-emerald"
                    >
                      {PAYMENT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center gap-3 pt-3 mt-auto border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-heading text-label-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-bold shadow-emerald-cta transition-all flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>{editingTx ? 'Update Transaction' : 'Save Transaction'}</span>
                </button>
              </div>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
