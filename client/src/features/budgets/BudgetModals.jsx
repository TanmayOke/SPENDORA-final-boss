import { useEffect, useState } from 'react';
import { X, PieChart, Target, PlusCircle, Check } from 'lucide-react';
import { BUDGET_CATEGORIES } from './mockBudgetsData';
import { formatINR } from '../../utils/formatters';

function ModalFrame({ open, onClose, title, subtitle, icon: Icon, iconTone, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-surface-container border border-white/[0.08] p-6 shadow-popover flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconTone}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h2 id="budget-modal-title" className="font-heading text-headline-md text-on-surface font-semibold">
                {title}
              </h2>
              {subtitle && (
                <p className="font-body text-xs text-on-surface-variant">{subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export function BudgetModal({
  open,
  editingBudget,
  existingCategories = [],
  prefill,
  onClose,
  onSave,
}) {
  const [category, setCategory] = useState('Entertainment');
  const [limit, setLimit] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingBudget) {
      setCategory(editingBudget.category);
      setLimit(String(editingBudget.limit));
    } else if (prefill) {
      setCategory(prefill.category);
      setLimit(String(prefill.limit));
    } else {
      const firstUnused =
        BUDGET_CATEGORIES.find((c) => !existingCategories.includes(c)) || BUDGET_CATEGORIES[0];
      setCategory(firstUnused);
      setLimit('');
    }
    setError('');
  }, [open, editingBudget, prefill, existingCategories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(limit);
    if (!num || Number.isNaN(num) || num <= 0) {
      setError('Enter a monthly budget limit greater than ₹0.');
      return;
    }
    if (!editingBudget && existingCategories.includes(category)) {
      setError(`A budget for ${category} already exists this month. Adjust it instead.`);
      return;
    }
    onSave({
      ...(editingBudget || {}),
      category,
      limit: Math.round(num),
    });
  };

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title={editingBudget ? `Adjust ${editingBudget.category} Limit` : 'Add Monthly Budget'}
      subtitle="Set a monthly category spending cap in INR."
      icon={PieChart}
      iconTone="bg-primary/15 text-primary"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="budget-category" className="font-heading text-label-sm text-on-surface-variant">
            Category
          </label>
          <select
            id="budget-category"
            disabled={Boolean(editingBudget)}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setError('');
            }}
            className="h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-label-md focus:outline-none focus:border-emerald disabled:opacity-60"
          >
            {BUDGET_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="budget-limit" className="font-heading text-label-sm text-on-surface-variant">
            Monthly Limit (INR)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-3.5 text-outline font-heading font-semibold">₹</span>
            <input
              id="budget-limit"
              type="number"
              min="1"
              step="100"
              placeholder="e.g. 15000"
              value={limit}
              onChange={(e) => {
                setLimit(e.target.value);
                setError('');
              }}
              className="w-full h-11 pl-8 pr-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-tabular-md tabular-nums focus:outline-none focus:border-emerald"
            />
          </div>
          {error && <p className="text-xs text-rose font-body mt-0.5">{error}</p>}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-heading text-label-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-bold shadow-emerald-cta inline-flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>{editingBudget ? 'Update Budget' : 'Save Budget'}</span>
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}

export function GoalModal({ open, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [savedAmount, setSavedAmount] = useState('0');
  const [deadline, setDeadline] = useState('2027-06-30');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    setTitle('');
    setTargetAmount('');
    setSavedAmount('0');
    setDeadline('2027-06-30');
    setErrors({});
  }, [open]);

  const parsedTarget = Number(targetAmount) || 0;
  const parsedSaved = Number(savedAmount) || 0;
  const remaining = Math.max(0, parsedTarget - parsedSaved);

  const monthsLeft = (() => {
    if (!deadline) return 12;
    const end = new Date(deadline);
    const now = new Date('2026-11-28');
    const diff = (end.getFullYear() - now.getFullYear()) * 12 + (end.getMonth() - now.getMonth());
    return Math.max(1, diff);
  })();

  const estimatedMonthly = remaining > 0 ? Math.ceil(remaining / monthsLeft) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = 'Enter a goal title.';
    if (!parsedTarget || parsedTarget <= 0) {
      nextErrors.targetAmount = 'Target amount must be greater than ₹0.';
    }
    if (parsedSaved < 0) {
      nextErrors.savedAmount = 'Saved amount cannot be negative.';
    }
    if (parsedTarget > 0 && parsedSaved > parsedTarget) {
      nextErrors.savedAmount = 'Initial saved amount cannot exceed target.';
    }
    if (!deadline) nextErrors.deadline = 'Choose a target deadline.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      _id: `g-${Date.now()}`,
      title: title.trim(),
      subtitle: 'Custom Savings Milestone',
      tag: `${monthsLeft} Mo Left`,
      targetAmount: Math.round(parsedTarget),
      savedAmount: Math.round(parsedSaved),
      deadline,
      monthlySip: estimatedMonthly,
      accent: 'emerald',
      footerNote: estimatedMonthly > 0 ? `${formatINR(estimatedMonthly)}/mo suggested` : 'Goal funded',
    });
  };

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="Create Savings Goal"
      subtitle="Track a milestone with target amount, deadline, and automatic pacing."
      icon={Target}
      iconTone="bg-secondary-container/30 text-secondary"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="goal-title" className="font-heading text-label-sm text-on-surface-variant">
            Goal Title
          </label>
          <input
            id="goal-title"
            type="text"
            placeholder="e.g. Emergency Fund, Europe Trip, Bike Downpayment"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((p) => ({ ...p, title: undefined }));
            }}
            className="h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-body text-body-md focus:outline-none focus:border-emerald"
          />
          {errors.title && <p className="text-xs text-rose font-body">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="goal-target" className="font-heading text-label-sm text-on-surface-variant">
              Target Amount (₹)
            </label>
            <input
              id="goal-target"
              type="number"
              min="1"
              placeholder="200000"
              value={targetAmount}
              onChange={(e) => {
                setTargetAmount(e.target.value);
                setErrors((p) => ({ ...p, targetAmount: undefined }));
              }}
              className="h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-tabular-md tabular-nums focus:outline-none focus:border-emerald"
            />
            {errors.targetAmount && (
              <p className="text-xs text-rose font-body">{errors.targetAmount}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="goal-saved" className="font-heading text-label-sm text-on-surface-variant">
              Starting Saved (₹)
            </label>
            <input
              id="goal-saved"
              type="number"
              min="0"
              placeholder="0"
              value={savedAmount}
              onChange={(e) => {
                setSavedAmount(e.target.value);
                setErrors((p) => ({ ...p, savedAmount: undefined }));
              }}
              className="h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-tabular-md tabular-nums focus:outline-none focus:border-emerald"
            />
            {errors.savedAmount && (
              <p className="text-xs text-rose font-body">{errors.savedAmount}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="goal-deadline" className="font-heading text-label-sm text-on-surface-variant">
            Target Deadline
          </label>
          <input
            id="goal-deadline"
            type="date"
            value={deadline}
            onChange={(e) => {
              setDeadline(e.target.value);
              setErrors((p) => ({ ...p, deadline: undefined }));
            }}
            className="h-11 px-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-label-md focus:outline-none focus:border-emerald [color-scheme:dark]"
          />
          {errors.deadline && <p className="text-xs text-rose font-body">{errors.deadline}</p>}
        </div>

        {parsedTarget > 0 && (
          <div className="p-3 rounded-xl bg-surface-container-low border border-white/[0.06] flex items-center justify-between text-label-sm font-heading">
            <span className="text-on-surface-variant">Estimated monthly pace ({monthsLeft} mo):</span>
            <span className="text-primary font-bold tabular-nums">{formatINR(estimatedMonthly)} / mo</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-heading text-label-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-bold shadow-emerald-cta inline-flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>Create Goal</span>
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}

const CONTRIBUTE_PRESETS = [2500, 5000, 10000, 25000];

export function ContributeModal({ goal, onClose, onContribute }) {
  const [amount, setAmount] = useState('5000');
  const [error, setError] = useState('');

  useEffect(() => {
    if (goal) {
      setAmount('5000');
      setError('');
    }
  }, [goal]);

  if (!goal) return null;

  const numAmount = Number(amount) || 0;
  const projected = Math.min(goal.targetAmount, goal.savedAmount + Math.max(0, numAmount));
  const projectedPct =
    goal.targetAmount > 0 ? Math.min(100, (projected / goal.targetAmount) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!numAmount || numAmount <= 0) {
      setError('Enter a contribution amount greater than ₹0.');
      return;
    }
    onContribute(goal._id, Math.round(numAmount));
  };

  return (
    <ModalFrame
      open={Boolean(goal)}
      onClose={onClose}
      title={`Contribute to ${goal.title}`}
      subtitle={`Current progress: ${formatINR(goal.savedAmount)} of ${formatINR(goal.targetAmount)}`}
      icon={PlusCircle}
      iconTone="bg-primary/15 text-primary"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {CONTRIBUTE_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setAmount(String(preset));
                setError('');
              }}
              className={`px-3 py-1.5 rounded-lg font-heading text-label-sm border transition-colors ${
                Number(amount) === preset
                  ? 'bg-primary/15 border-primary/40 text-primary'
                  : 'bg-surface-container-low border-white/[0.06] text-on-surface-variant hover:text-on-surface'
              }`}
            >
              +{formatINR(preset)}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contribute-amount" className="font-heading text-label-sm text-on-surface-variant">
            Contribution Amount (₹)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-3.5 text-outline font-heading font-semibold">₹</span>
            <input
              id="contribute-amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              className="w-full h-11 pl-8 pr-3.5 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-heading text-tabular-md tabular-nums focus:outline-none focus:border-emerald"
            />
          </div>
          {error && <p className="text-xs text-rose font-body">{error}</p>}
        </div>

        <div className="p-3.5 rounded-xl bg-surface-container-low border border-white/[0.06] flex flex-col gap-2">
          <div className="flex items-center justify-between text-label-sm font-heading tabular-nums">
            <span className="text-on-surface-variant">Projected Progress</span>
            <span className="text-primary font-semibold">
              {formatINR(projected)} ({projectedPct.toFixed(1)}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${projectedPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-heading text-label-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-bold shadow-emerald-cta inline-flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>Add Contribution</span>
          </button>
        </div>
      </form>
    </ModalFrame>
  );
}
