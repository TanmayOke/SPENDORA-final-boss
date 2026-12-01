import { motion } from 'framer-motion';
import { ShieldCheck, Plane, Car, Laptop, Target, Trash2 } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

function getGoalIcon(title = '') {
  const lower = title.toLowerCase();
  if (/emergency|reserve|fund/.test(lower)) return ShieldCheck;
  if (/trip|kyoto|travel|vacation/.test(lower)) return Plane;
  if (/ev|car|bike/.test(lower)) return Car;
  if (/laptop|workstation|mac|studio/.test(lower)) return Laptop;
  return Target;
}

function formatDeadline(iso) {
  if (!iso) return 'Flexible';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

function GoalProgressRing({ pct, accent }) {
  const clamped = Math.min(100, Math.max(0, pct));
  const strokeColor = accent === 'violet' ? 'text-secondary' : 'text-primary';

  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
        <path
          className="text-surface-container-lowest"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path
          className={`${strokeColor} transition-all duration-500`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeDasharray={`${clamped}, 100`}
          strokeLinecap="round"
          strokeWidth="3.5"
        />
      </svg>
      <span className="absolute font-heading text-tabular-sm font-bold text-on-surface tabular-nums">
        {Math.round(clamped)}%
      </span>
    </div>
  );
}

export default function GoalCard({ goal, index = 0, onContribute, onDelete }) {
  const Icon = getGoalIcon(goal.title);
  const pct = goal.targetAmount > 0 ? (goal.savedAmount / goal.targetAmount) * 100 : 0;
  const remaining = Math.max(0, goal.targetAmount - goal.savedAmount);
  const isCompleted = goal.savedAmount >= goal.targetAmount;
  const isViolet = goal.accent === 'violet';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="rounded-2xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col justify-between hover:bg-surface-container-high/70 transition-all"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isViolet
                  ? 'bg-secondary-container/25 text-secondary'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-heading text-[18px] text-on-surface font-semibold truncate">
                  {goal.title}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-heading font-semibold ${
                    isCompleted
                      ? 'bg-primary/15 text-primary'
                      : isViolet
                      ? 'bg-secondary-container/25 text-secondary'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {isCompleted ? 'Funded' : goal.tag || 'Active'}
                </span>
              </div>
              <span className="text-on-surface-variant font-body text-xs block truncate mt-0.5">
                {goal.subtitle || `Target milestone • Due ${formatDeadline(goal.deadline)}`}
              </span>
            </div>
          </div>

          <GoalProgressRing pct={pct} accent={goal.accent} />
        </div>

        {/* Metrics Split */}
        <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-surface-container-low border border-white/[0.05] tabular-nums">
          <div className="min-w-0">
            <span className="text-on-surface-variant font-heading text-[11px] block">Saved</span>
            <span className="font-heading text-tabular-md font-bold text-on-surface block truncate">
              {formatINR(goal.savedAmount)}
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-on-surface-variant font-heading text-[11px] block">Target</span>
            <span className="font-heading text-tabular-md font-semibold text-on-surface-variant block truncate">
              {formatINR(goal.targetAmount)}
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-on-surface-variant font-heading text-[11px] block">Remaining</span>
            <span
              className={`font-heading text-tabular-md font-bold block truncate ${
                isViolet ? 'text-secondary' : 'text-primary'
              }`}
            >
              {formatINR(remaining)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/[0.05] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-on-surface-variant font-heading text-label-sm">
          <span className={`w-2 h-2 rounded-full ${isViolet ? 'bg-secondary' : 'bg-primary'}`} />
          <span>{goal.footerNote || 'Active savings milestone'}</span>
          <span>• Due {formatDeadline(goal.deadline)}</span>
        </div>

        <div className="flex items-center gap-2">
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(goal._id)}
              aria-label={`Delete ${goal.title}`}
              className="p-1.5 rounded-lg text-outline hover:text-rose hover:bg-rose/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onContribute(goal)}
            className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container font-heading text-label-md text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-emerald/50"
          >
            + Contribute
          </button>
        </div>
      </div>
    </motion.article>
  );
}
