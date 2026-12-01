import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Sparkles,
  PieChart,
  Flag,
  PlusCircle,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { formatINR, formatMonthLabel } from '../utils/formatters';
import { addToast } from '../features/ui/uiSlice';
import {
  contributeGoal,
  createBudget,
  createGoal,
  deleteBudget,
  deleteGoal,
  fetchBudgets,
  fetchGoals,
  updateBudget,
} from '../features/budgets/budgetsSlice';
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

function BudgetsSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse" aria-busy="true" aria-label="Loading budgets">
      <div className="h-36 rounded-2xl bg-surface-container border border-white/[0.06]" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="h-52 rounded-2xl bg-surface-container border border-white/[0.06]" />
        ))}
      </div>
    </div>
  );
}

export default function BudgetsPage() {
  const dispatch = useDispatch();
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const { budgets, goals, budgetsLoading, goalsLoading, error } = useSelector(
    (state) => state.budgets
  );

  const [activeTab, setActiveTab] = useState('budgets');
  const [sortBy, setSortBy] = useState('velocity');

  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [budgetPrefill, setBudgetPrefill] = useState(null);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [contributingGoal, setContributingGoal] = useState(null);

  const loadData = useCallback(() => {
    dispatch(fetchBudgets(selectedMonth));
    dispatch(fetchGoals());
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const sortedBudgets = useMemo(() => {
    const copy = [...budgets];
    if (sortBy === 'alpha') {
      copy.sort((a, b) => a.category.localeCompare(b.category));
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

  const handleSaveBudget = async (payload) => {
    setBudgetModalOpen(false);
    setEditingBudget(null);
    setBudgetPrefill(null);

    if (payload._id) {
      const res = await dispatch(updateBudget({ id: payload._id, limit: payload.limit }));
      if (updateBudget.fulfilled.match(res)) {
        dispatch(addToast({ type: 'success', message: `${payload.category} budget updated.` }));
      } else {
        dispatch(addToast({ type: 'error', message: res.payload || 'Failed to update budget.' }));
      }
    } else {
      const res = await dispatch(
        createBudget({ category: payload.category, month: selectedMonth, limit: payload.limit })
      );
      if (createBudget.fulfilled.match(res)) {
        dispatch(addToast({ type: 'success', message: `${payload.category} budget created.` }));
      } else {
        dispatch(addToast({ type: 'error', message: res.payload || 'Failed to create budget.' }));
      }
    }
  };

  const handleDeleteBudget = async (id) => {
    const res = await dispatch(deleteBudget(id));
    if (deleteBudget.fulfilled.match(res)) {
      dispatch(addToast({ type: 'success', message: 'Budget removed.' }));
    } else {
      dispatch(addToast({ type: 'error', message: res.payload || 'Failed to delete budget.' }));
    }
  };

  const handleSaveGoal = async (newGoal) => {
    setGoalModalOpen(false);
    const res = await dispatch(
      createGoal({
        title: newGoal.title,
        targetAmount: newGoal.targetAmount,
        savedAmount: newGoal.savedAmount,
        deadline: newGoal.deadline,
      })
    );
    if (createGoal.fulfilled.match(res)) {
      dispatch(addToast({ type: 'success', message: `Goal "${newGoal.title}" created.` }));
    } else {
      dispatch(addToast({ type: 'error', message: res.payload || 'Failed to create goal.' }));
    }
  };

  const handleDeleteGoal = async (id) => {
    const res = await dispatch(deleteGoal(id));
    if (deleteGoal.fulfilled.match(res)) {
      dispatch(addToast({ type: 'success', message: 'Goal removed.' }));
    } else {
      dispatch(addToast({ type: 'error', message: res.payload || 'Failed to delete goal.' }));
    }
  };

  const handleContributeGoal = async (goalId, amount) => {
    setContributingGoal(null);
    const res = await dispatch(contributeGoal({ id: goalId, amount }));
    if (contributeGoal.fulfilled.match(res)) {
      dispatch(
        addToast({ type: 'success', message: `Added ${formatINR(amount)} toward goal!` })
      );
    } else {
      dispatch(addToast({ type: 'error', message: res.payload || 'Failed to contribute.' }));
    }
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
              <span>Spendora Threshold Engine</span>
            </span>
            <span className="text-on-surface-variant font-heading text-label-sm">
              • {formatMonthLabel(selectedMonth)} cycle
            </span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            Budgets &amp; Financial Goals
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Monthly spending ceilings computed live from your expenses, plus savings goal milestones.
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

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-rose/10 border border-rose/30 p-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-rose">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="font-body text-body-md">{error}</span>
          </div>
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-heading text-label-sm hover:bg-surface-container-high"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* TAB 1: BUDGETS */}
      {activeTab === 'budgets' ? (
        budgetsLoading && budgets.length === 0 ? (
          <BudgetsSkeleton />
        ) : (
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
                    No category budgets configured for {formatMonthLabel(selectedMonth)}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant max-w-md">
                    Set monthly spending limits to track real-time progress against your logged transactions.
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
                      onDelete={handleDeleteBudget}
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
        )
      ) : /* TAB 2: SAVINGS GOALS */ goalsLoading && goals.length === 0 ? (
        <BudgetsSkeleton />
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading text-headline-md font-bold text-on-surface tracking-tight">
                  Active Savings &amp; Wealth Milestones
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/25 text-secondary text-label-sm font-heading">
                  {goals.length} Active {goals.length === 1 ? 'Goal' : 'Goals'}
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
                  onDelete={handleDeleteGoal}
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
