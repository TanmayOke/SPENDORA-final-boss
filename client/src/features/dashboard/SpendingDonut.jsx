import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { formatCompactINR, formatINR } from '../../utils/formatters';

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl bg-highlight border border-white/[0.12] px-3 py-2 shadow-popover text-label-sm font-heading">
      <div className="flex items-center gap-2 mb-0.5">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
        <span className="text-on-surface font-semibold">{item.category}</span>
      </div>
      <div className="text-on-surface-variant tabular-nums">
        {formatINR(item.amount)} ({item.pct}%)
      </div>
    </div>
  );
}

export default function SpendingDonut({
  categories = [],
  totalSpent = 0,
  monthShortLabel = 'Nov',
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="lg:col-span-4 rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-5 lg:p-6 flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight">
            Spend Allocation
          </h2>
          <p className="font-body text-label-sm text-on-surface-variant tabular-nums">
            {formatINR(totalSpent)} dispersed in {monthShortLabel}
          </p>
        </div>
        <PieChartIcon className="w-5 h-5 text-on-surface-variant shrink-0" />
      </div>

      <div className="relative flex items-center justify-center my-4 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categories}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={84}
              paddingAngle={3}
              stroke="none"
              cornerRadius={6}
              startAngle={90}
              endAngle={-270}
            >
              {categories.map((entry) => (
                <Cell key={entry.category} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-heading text-tabular-md text-on-surface font-bold tabular-nums">
            {formatCompactINR(totalSpent)}
          </span>
          <span className="text-[11px] font-heading text-on-surface-variant uppercase tracking-wider">
            Spent in {monthShortLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/30">
        {categories.slice(0, 4).map((item) => (
          <div
            key={item.category}
            className="flex items-center justify-between gap-2 text-label-sm font-heading"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-on-surface truncate">{item.category}</span>
            </div>
            <div className="flex items-center gap-2.5 tabular-nums shrink-0">
              <span className="text-on-surface-variant font-medium">{item.pct}%</span>
              <span className="text-on-surface font-semibold">{formatINR(item.amount)}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
