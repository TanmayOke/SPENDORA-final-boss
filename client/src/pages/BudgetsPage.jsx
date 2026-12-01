import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Sparkles,
  PieChart,
  Flag,
  PlusCircle,
  Wand2,
  Check,
  BrainCircuit,
} from 'lucide-react';
import { formatINR, formatMonthLabel } from '../utils/formatters';
import {
  INITIAL_MOCK_BUDGETS,
  INITIAL_MOCK_GOALS,
} from '../features/budgets/mockBudgetsData';
import BudgetSummaryBar from '../features/budgets/BudgetSummaryBar';
import BudgetCard from '../features/budgets/BudgetCard';
import GoalCard from '../features/budgets/GoalCard';
import {
  BudgetModal,
  GoalModal,
  ContributeModal,
} from '../features/budgets/BudgetModals';

const QUICK_TEMPLATES = [
  { category: 'Entertainment', label: '+ Entertainment (₹12k)', limit: 12000 },
  { category: 'Education', label: '+ Education (₹15k)', limit: 15000 },
  { category: 'Other', label: '+ Weekend Buffer (₹10k)', limit: 10000 },
];

export default function BudgetsPage() {
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const [activeTab, setActiveTab] = useState('budgets');
  const [budgets, setBudgets] = useState(INITIAL_MOCK_BUDGETS);
  const [goals, setGoals] = useState(INITIAL_MOCK_GOALS);
  const [sortBy, setSortBy] = useState('velocity');
  const [sweepApplied, setSweepApplied] = useState(false);

  // Modal states
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [budgetPrefill, setBudgetPrefill] = useState(null);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [contributingGoal, setContributingGoal] = useState(null);

  const sortedBudgets = useMemo(() => {
    const copy = [...budgets];
    if (sortBy === 'alpha') {
      copy.sort((a, b) => (a.title || a.category).localeCompare(b.title || b.category));
    } else if (sortBy === 'limit') {
      copy.sort((a, b) => b.limit - a.limit);
    } else {
      copy.sort((a, b) => b.spent / (b.limit || 1) - a.spent / (a.limit || 1));
    }
    return copy;
  }, [budgets, sortBy]);

  const totalGoalTarget = useMemo(
    () => goals.reduce((sum, g) => sum + g.targetAmount, 0),
    [goals]
  );

  const handleSaveBudget = (payload) => {
    setBudgets((prev) => {
      const idx = prev.findIndex((b) => b._id === payload._id || b.category === payload.category);
      if (idx >= 0) {
        return prev.map((b, i) => (i === idx ? { ...b, limit: payload.limit } : b));
      }
      return [
        ...prev,
        {
          _id: `b-${Date.now()}`,
          category: payload.category,
          title: payload.category,
          subtitle: `${payload.category} monthly cap`,
          spent: 0,
          limit: payload.limit,
          insight: 'New spending ceiling active',
          footerNote: 'Custom monthly limit',
        },
      ];
    });
    setBudgetModalOpen(false);
    setEditingBudget(null);
    setBudgetPrefill(null);
  };

  const handleSaveGoal = (newGoal) => {
    setGoals((prev) => [newGoal, ...prev]);
    setGoalModalOpen(false);
  };

  const handleContributeGoal = (goalId, amount) => {
    setGoals((prev) =>
      prev.map((g) =>
        g._id === goalId ? { ...g, savedAmount: g.savedAmount + amount } : g
      )
    );
    setContributingGoal(null);
  };

  const handleApplySweep = () => {
    if (sweepApplied) return;
    setSweepApplied(true);
    setGoals((prev) =>
      prev.map((g) =>
        g._id === 'g-kyoto' ? { ...g, savedAmount: g.savedAmount + 18000 } : g
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col w-full gap-6 lg:gap-8 relative"
    >
      {/* Header Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/25 text-secondary text-label-sm font-heading">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Spendora Sentinel Engine</span>
            </span>
            <span className="text-on-surface-variant font-heading text-label-sm">
              • {formatMonthLabel(selectedMonth)} cycle
            </span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            Budgets &amp; Financial Goals
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Proactive spending ceilings and targeted wealth milestones for {formatMonthLabel(selectedMonth)}.
          </p>
        </div>

        {/* Tabs Switcher & Primary Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Budgets and Goals views"
            className="flex items-center p-1 rounded-xl bg-surface-container-low border border-white/[0.06]"
          >
            <button
              role="tab"
              aria-selected={activeTab === 'budgets'}
              type="button"
              onClick={() => setActiveTab('budgets')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-label-md transition-all ${
                activeTab === 'budgets'
                  ? 'bg-surface-container text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <PieChart className={`w-4 h-4 ${activeTab === 'budgets' ? 'text-primary' : ''}`} />
              <span>Budgets</span>
              <span className="text-label-sm px-1.5 py-0.5 rounded-md bg-surface-container-high text-on-surface-variant tabular-nums">
                {budgets.length}
              </span>
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'goals'}
              type="button"
              onClick={() => setActiveTab('goals')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-label-md transition-all ${
                activeTab === 'goals'
                  ? 'bg-surface-container text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Flag className={`w-4 h-4 ${activeTab === 'goals' ? 'text-secondary' : ''}`} />
              <span>Savings Goals</span>
              <span className="text-label-sm px-1.5 py-0.5 rounded-md bg-surface-container-highest text-secondary tabular-nums">
                {goals.length}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (activeTab === 'budgets') {
                setEditingBudget(null);
                setBudgetPrefill(null);
                setBudgetModalOpen(true);
              } else {
                setGoalModalOpen(true);
              }
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-semibold shadow-emerald-cta transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{activeTab === 'budgets' ? 'Add Budget' : 'Add Goal'}</span>
          </button>
        </div>
      </div>

      {/* Autonomous Liquidity Advisory Strip */}
      <div className="relative overflow-hidden rounded-2xl bg-surface-container-low border border-white/[0.07] p-4 lg:p-5 shadow-card">
        <div className="absolute right-0 top-0 bottom-0 w-72 bg-gradient-to-l from-secondary/10 to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start md:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-heading text-label-md text-on-surface font-semibold">
                  Autonomous Liquidity Advisory
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary/15 text-secondary text-label-sm font-heading">
                  99.4% Confidence
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                Surplus pacing detected. Capping weekend dining by ₹2,800 unlocks an accelerated{' '}
                <strong className="text-on-surface">₹18,000</strong> sweep into your{' '}
                <strong className="text-on-surface">Kyoto &amp; Tokyo Autumn Trip</strong> fund.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApplySweep}
            disabled={sweepApplied}
            className={`px-4 py-2 rounded-xl font-heading text-label-md transition-colors inline-flex items-center gap-1.5 shrink-0 ${
              sweepApplied
                ? 'bg-primary/15 text-primary border border-primary/25'
                : 'bg-secondary-container/40 hover:bg-secondary-container/70 text-secondary'
            }`}
          >
            {sweepApplied ? (
              <>
                <Check className="w-4 h-4" />
                <span>₹18,000 Swept to Kyoto Goal</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Apply Recommended Sweep</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* TAB 1: BUDGETS */}
      {activeTab === 'budgets' ? (
        <div className="flex flex-col gap-6">
          <BudgetSummaryBar budgets={budgets} />

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-headline-md font-bold text-on-surface tracking-tight">
                Category Limits &amp; Drift Monitoring
              </h2>

              <div className="flex items-center gap-2 text-on-surface-variant font-heading text-label-sm">
                <label htmlFor="budget-sort">Sort by:</label>
                <select
                  id="budget-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-surface-container-low border border-white/[0.07] text-on-surface px-3 py-1.5 rounded-lg text-label-sm font-heading focus:outline-none focus:border-emerald cursor-pointer"
                >
                  <option value="velocity">Highest Burn Velocity</option>
                  <option value="alpha">Alphabetical</option>
                  <option value="limit">Largest Allocation</option>
                </select>
              </div>
            </div>

            {sortedBudgets.length === 0 ? (
              <div className="rounded-2xl bg-surface-container border border-white/[0.07] p-8 text-center flex flex-col items-center gap-3">
                <p className="font-heading text-headline-md text-on-surface">
                  No category budgets configured yet
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditingBudget(null);
                    setBudgetPrefill(null);
                    setBudgetModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-primary-container text-on-primary-container font-heading text-label-md font-semibold"
                >
                  + Add Budget
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedBudgets.map((budget, idx) => (
                  <BudgetCard
                    key={budget._id}
                    budget={budget}
                    index={idx}
                    onAdjust={(b) => {
                      setEditingBudget(b);
                      setBudgetPrefill(null);
                      setBudgetModalOpen(true);
                    }}
                    onDelete={(id) =>
                      setBudgets((prev) => prev.filter((item) => item._id !== id))
                    }
                  />
                ))}
              </div>
            )}

            {/* Quick Template Strip */}
            <div className="p-5 rounded-2xl bg-surface-container-low/75 border border-dashed border-outline-variant/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-[16px] text-on-surface font-semibold">
                    Create New Category Spending Ceiling
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Set micro-caps to prevent leakage in emerging expense categories.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-label-sm font-heading text-on-surface-variant">
                  Quick templates:
                </span>
                {QUICK_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.category}
                    type="button"
                    onClick={() => {
                      setEditingBudget(null);
                      setBudgetPrefill({ category: tpl.category, limit: tpl.limit });
                      setBudgetModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-white/[0.06] text-on-surface text-label-sm font-heading transition-colors"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: SAVINGS GOALS */
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading text-headline-md font-bold text-on-surface tracking-tight">
                  Active Savings &amp; Wealth Milestones
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/25 text-secondary text-label-sm font-heading">
                  {goals.length} Active Funds
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                Cumulative target of{' '}
                <strong className="text-on-surface tabular-nums">
                  {formatINR(totalGoalTarget)}
                </strong>{' '}
                across your savings goals.
              </p>
            </div>
          </div>

          {goals.length === 0 ? (
            <div className="rounded-2xl bg-surface-container border border-white/[0.07] p-8 text-center flex flex-col items-center gap-3">
              <p className="font-heading text-headline-md text-on-surface">
                No savings goals added yet
              </p>
              <button
                type="button"
                onClick={() => setGoalModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-primary-container text-on-primary-container font-heading text-label-md font-semibold"
              >
                + Add Goal
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {goals.map((goal, idx) => (
                <GoalCard
                  key={goal._id}
                  goal={goal}
                  index={idx}
                  onContribute={(g) => setContributingGoal(g)}
                  onDelete={(id) =>
                    setGoals((prev) => prev.filter((item) => item._id !== id))
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      <BudgetModal
        open={budgetModalOpen}
        editingBudget={editingBudget}
        existingCategories={budgets.map((b) => b.category)}
        prefill={budgetPrefill}
        onClose={() => {
          setBudgetModalOpen(false);
          setEditingBudget(null);
          setBudgetPrefill(null);
        }}
        onSave={handleSaveBudget}
      />

      <GoalModal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        onSave={handleSaveGoal}
      />

      <ContributeModal
        goal={contributingGoal}
        onClose={() => setContributingGoal(null)}
        onContribute={handleContributeGoal}
      />
    </motion.div>
  );
}
