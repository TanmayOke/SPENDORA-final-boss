import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { formatCompactINR, formatINR } from '../../utils/formatters';

function CashflowTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  return (
    <div className="rounded-xl bg-highlight border border-white/[0.12] px-3.5 py-2.5 shadow-popover text-label-sm font-heading">
      <p className="text-on-surface font-semibold mb-1.5">
        {row.isCurrent ? `${label} (Current)` : label}
      </p>
      <div className="flex flex-col gap-1 tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-on-surface-variant">Income</span>
          <span className="text-primary font-semibold">{formatCompactINR(row.income)}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-on-surface-variant">Expenses</span>
          <span className="text-tertiary font-semibold">{formatCompactINR(row.expenses)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 pt-1 border-t border-white/[0.08]">
          <span className="text-secondary">Surplus</span>
          <span className="text-secondary font-semibold">{formatCompactINR(row.surplus)}</span>
        </div>
      </div>
    </div>
  );
}

export default function TrendBars({ series = [], averageSurplus = 0 }) {
  const firstLabel = series[0]?.label || 'Jun';
  const lastLabel = series[series.length - 1]?.label || 'Nov';

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.15 }}
      className="lg:col-span-8 rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-5 lg:p-6 flex flex-col justify-between"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight">
            Income vs. Expenses
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Historical 6-month cashflow velocity ({firstLabel} – {lastLabel})
          </p>
        </div>

        <div className="flex items-center gap-4 text-label-sm font-heading">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-on-surface">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
            <span className="text-on-surface">Expenses</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded bg-secondary" />
            <span className="text-secondary">Surplus</span>
          </div>
        </div>
      </div>

      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={series} barGap={6} margin={{ top: 10, right: 6, left: 6, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(134, 148, 138, 0.18)"
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={({ x, y, payload }) => {
                const entry = series.find((item) => item.label === payload.value);
                const isCurrent = entry?.isCurrent;
                return (
                  <text
                    x={x}
                    y={y + 14}
                    textAnchor="middle"
                    fill={isCurrent ? '#4edea3' : '#bbcabf'}
                    fontSize={12}
                    fontWeight={isCurrent ? 700 : 500}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {isCurrent ? `${payload.value} (Cur)` : payload.value}
                  </text>
                );
              }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(35, 42, 53, 0.45)', radius: 8 }}
              content={<CashflowTooltip />}
            />
            <Bar dataKey="income" name="Income" barSize={16} radius={[4, 4, 0, 0]}>
              {series.map((entry) => (
                <Cell
                  key={`inc-${entry.month}`}
                  fill={entry.isCurrent ? '#4edea3' : 'rgba(78, 222, 163, 0.72)'}
                />
              ))}
            </Bar>
            <Bar dataKey="expenses" name="Expenses" barSize={16} radius={[4, 4, 0, 0]}>
              {series.map((entry) => (
                <Cell
                  key={`exp-${entry.month}`}
                  fill={entry.isCurrent ? '#ffb2b7' : 'rgba(255, 178, 183, 0.62)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-label-sm font-heading text-on-surface-variant pt-3 border-t border-outline-variant/30 mt-3">
        <span>
          Average monthly surplus:{' '}
          <strong className="text-on-surface tabular-nums">{formatINR(averageSurplus)}</strong>
        </span>
        <Link
          to="/analytics"
          className="inline-flex items-center gap-1 text-primary hover:text-primary-fixed-dim transition-colors"
        >
          <span>Full cashflow audit</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.section>
  );
}
