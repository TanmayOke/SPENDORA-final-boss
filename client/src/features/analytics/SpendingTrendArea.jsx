import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { formatCompactINR, formatINR } from '../../utils/formatters';

function AnalyticsAreaTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const row = payload[0]?.payload;
  if (!row) return null;
  const net = (row.income || 0) - (row.expenses || 0);
  const savingsPct = row.income > 0 ? ((net / row.income) * 100).toFixed(1) : '0.0';

  return (
    <div className="rounded-xl bg-surface-container-high border border-white/[0.1] p-3.5 shadow-popover w-64 font-heading">
      <div className="flex items-center justify-between mb-2">
        <span className="text-label-sm text-on-surface font-bold">{label}</span>
        {row.isCurrent && (
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-semibold">
            Active Period
          </span>
        )}
      </div>

      <div className="space-y-1.5 text-label-sm tabular-nums">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Inflows:
          </span>
          <span className="text-on-surface font-semibold">{formatINR(row.income)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-tertiary-container" />
            Expenses:
          </span>
          <span className="text-tertiary font-semibold">{formatINR(row.expenses)}</span>
        </div>
        <div className="h-px bg-surface-container-highest my-1" />
        <div className="flex items-center justify-between">
          <span className="text-on-surface font-medium">Net Savings:</span>
          <span className="text-primary font-bold">
            {formatINR(net)}{' '}
            <span className="text-[11px] font-normal text-on-surface-variant">({savingsPct}%)</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SpendingTrendArea({ data = [], rangeLabel = 'June – Nov 2026' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="w-full rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col gap-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-heading text-headline-md font-bold text-on-surface">
              Monthly Spending &amp; Cashflow Trend
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-heading text-label-sm">
              {rangeLabel}
            </span>
          </div>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            Aggregate inflow pacing mapped against fixed &amp; variable outflows
          </p>
        </div>

        <div className="flex items-center gap-4 text-label-sm font-heading flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-on-surface">Net Inflow (₹)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary-container" />
            <span className="text-on-surface">Total Expenses (₹)</span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="w-4 h-0.5 bg-outline" />
            <span>Baseline SIP Pacing</span>
          </div>
        </div>
      </div>

      <div className="w-full h-[270px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 14, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="spendoraIncomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4edea3" stopOpacity={0.32} />
                <stop offset="100%" stopColor="#4edea3" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="spendoraExpenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7886" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#ff7886" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(134, 148, 138, 0.16)"
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#bbcabf', fontSize: 12, fontFamily: 'Plus Jakarta Sans' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={(val) => formatCompactINR(val)}
              tick={{ fill: '#86948a', fontSize: 11, fontFamily: 'Plus Jakarta Sans' }}
            />
            <Tooltip content={<AnalyticsAreaTooltip />} />
            <ReferenceLine
              y={88900}
              stroke="#86948a"
              strokeDasharray="4 4"
              strokeOpacity={0.45}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Inflows"
              stroke="#4edea3"
              strokeWidth={2.5}
              fill="url(#spendoraIncomeGrad)"
              dot={{ r: 3.5, fill: '#0d141e', stroke: '#4edea3', strokeWidth: 2 }}
              activeDot={{ r: 5.5, fill: '#4edea3', stroke: '#0d141e', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#ff7886"
              strokeWidth={2.5}
              fill="url(#spendoraExpenseGrad)"
              dot={{ r: 3.5, fill: '#0d141e', stroke: '#ff7886', strokeWidth: 2 }}
              activeDot={{ r: 5.5, fill: '#ff7886', stroke: '#0d141e', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}
