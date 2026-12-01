import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, ArrowDownRight, Sparkles, Check } from 'lucide-react';

const TONE_MAP = {
  emerald: {
    badge: 'bg-primary/10 text-primary',
    stroke: '#4edea3',
    glow: 'bg-primary/5',
  },
  rose: {
    badge: 'bg-tertiary-container/25 text-tertiary',
    stroke: '#ffb2b7',
    glow: 'bg-tertiary/5',
  },
  violet: {
    badge: 'bg-secondary-container/35 text-secondary',
    stroke: '#d0bcff',
    glow: 'bg-secondary/10',
  },
};

const ICON_MAP = {
  upRight: ArrowUpRight,
  trendingUp: TrendingUp,
  down: ArrowDownRight,
  sparkles: Sparkles,
};

function MiniSparkline({ points = [], color }) {
  if (!points.length) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const width = 80;
  const height = 24;

  const coords = points.map((val, idx) => {
    const x = points.length === 1 ? width / 2 : (idx / (points.length - 1)) * (width - 4) + 2;
    const y = height - 3 - ((val - min) / range) * (height - 6);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const linePath = coords.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  const areaPath = `${linePath} V ${height} H ${coords[0][0]} Z`;

  return (
    <svg aria-hidden="true" className="w-20 h-6 overflow-visible shrink-0" viewBox={`0 0 ${width} ${height}`} fill="none">
      <path d={areaPath} fill={color} fillOpacity="0.1" />
      <path
        d={linePath}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RadialProgress({ pct = 0 }) {
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div className="w-8 h-8 relative flex items-center justify-center shrink-0">
      <svg className="w-8 h-8 -rotate-90 transform" viewBox="0 0 36 36" aria-hidden="true">
        <path
          className="text-surface-bright"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="text-primary"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeDasharray={`${clamped}, 100`}
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <Check className="w-3 h-3 text-primary absolute stroke-[2.75]" />
    </div>
  );
}

export default function StatCard({
  label,
  value,
  valueAccent = false,
  badgeText,
  badgeTone = 'emerald',
  badgeIcon = 'upRight',
  footerText,
  sparklinePoints,
  sparklineTone,
  progressPct,
  index = 0,
}) {
  const tone = TONE_MAP[badgeTone] || TONE_MAP.emerald;
  const sparkColor = (TONE_MAP[sparklineTone] || tone).stroke;
  const BadgeIcon = ICON_MAP[badgeIcon] || ArrowUpRight;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.05 }}
      className="group relative rounded-xl bg-surface-container border border-white/[0.07] shadow-card p-5 lg:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-container-high hover:border-white/[0.14] overflow-hidden"
    >
      <div
        className={`absolute -right-10 -bottom-10 w-28 h-28 rounded-full blur-2xl pointer-events-none ${tone.glow}`}
      />
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-heading text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
          {label}
        </span>
        {badgeText && (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-heading text-label-sm shrink-0 ${tone.badge}`}
          >
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{badgeText}</span>
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span
          className={`font-heading text-tabular-lg font-bold tabular-nums tracking-tight ${
            valueAccent ? 'text-primary' : 'text-on-surface'
          }`}
        >
          {value}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 mt-4 pt-2.5 border-t border-outline-variant/30">
        <span className="font-body text-label-sm text-on-surface-variant truncate">
          {footerText}
        </span>
        {typeof progressPct === 'number' ? (
          <RadialProgress pct={progressPct} />
        ) : (
          <MiniSparkline points={sparklinePoints} color={sparkColor} />
        )}
      </div>
    </motion.article>
  );
}
