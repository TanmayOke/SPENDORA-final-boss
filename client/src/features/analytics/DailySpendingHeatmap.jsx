import { useState } from 'react';
import { formatCompactINR, formatINR } from '../../utils/formatters';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getCellTone(entry, isSelected) {
  if (entry.isSpike) {
    return `bg-tertiary-container/40 text-tertiary ${
      isSelected ? 'ring-2 ring-tertiary' : 'hover:ring-2 hover:ring-tertiary'
    }`;
  }
  if (entry.amount === 0) {
    return `bg-surface-container-high text-on-surface-variant ${
      isSelected ? 'ring-2 ring-outline' : 'hover:ring-2 hover:ring-outline'
    }`;
  }
  if (entry.amount >= 15000) {
    return `bg-primary-container/60 text-primary ${
      isSelected ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary'
    }`;
  }
  if (entry.amount >= 10000) {
    return `bg-primary-container/45 text-primary ${
      isSelected ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary'
    }`;
  }
  if (entry.amount >= 2500) {
    return `bg-primary-container/30 text-primary/90 ${
      isSelected ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary'
    }`;
  }
  return `bg-primary-container/20 text-primary/80 ${
    isSelected ? 'ring-2 ring-primary shadow-[0_0_12px_rgba(78,222,163,0.28)]' : 'hover:ring-2 hover:ring-primary'
  }`;
}

function formatCellShort(amount) {
  if (amount === 0) return '₹0';
  if (amount < 1000) return `₹${amount}`;
  return formatCompactINR(amount).replace('.00', '');
}

export default function DailySpendingHeatmap({
  days = [],
  leadingEmptyDays = 6,
  monthShort = 'Nov',
}) {
  const defaultDay = days.find((d) => d.isToday) || days[days.length - 1] || days[0];
  const [selectedDay, setSelectedDay] = useState(defaultDay?.day || 28);

  const activeEntry = days.find((d) => d.day === selectedDay) || defaultDay;
  const disciplinedDays = days.filter((d) => d.amount <= 6000).length;

  return (
    <section className="rounded-xl bg-surface-container border border-white/[0.07] p-5 lg:p-6 shadow-card flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-headline-md font-bold text-on-surface">
            Daily Spending Intensity Heatmap
          </h3>
          <p className="font-body text-sm text-on-surface-variant">
            Cadence of {monthShort} daily velocity • {days.length}-day timeline matrix
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-label-sm font-heading text-on-surface-variant">
          <span className="w-2.5 h-2.5 rounded-sm bg-primary/25" />
          <span>
            Disciplined:{' '}
            <strong className="text-primary tabular-nums">
              {disciplinedDays} / {days.length} Days
            </strong>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-1">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center font-heading text-label-sm text-on-surface-variant">
          {WEEKDAYS.map((dayName) => (
            <span key={dayName}>{dayName}</span>
          ))}
        </div>

        {/* Custom Heatmap Calendar Matrix */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {Array.from({ length: leadingEmptyDays }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              aria-hidden="true"
              className="h-11 rounded-lg bg-surface-container-low/40 opacity-20"
            />
          ))}

          {days.map((entry) => {
            const isSelected = entry.day === selectedDay;
            return (
              <button
                key={entry.day}
                type="button"
                onClick={() => setSelectedDay(entry.day)}
                onMouseEnter={() => setSelectedDay(entry.day)}
                title={`${monthShort} ${entry.day}: ${formatINR(entry.amount)} — ${entry.note}`}
                className={`h-11 rounded-lg p-1.5 flex flex-col justify-between text-left transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald/60 ${getCellTone(
                  entry,
                  isSelected
                )}`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-[10px] font-heading ${
                      entry.isSpike
                        ? 'text-tertiary font-bold'
                        : isSelected || entry.isLowest
                        ? 'text-primary font-bold'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {String(entry.day).padStart(2, '0')}
                  </span>
                  {(entry.isSpike || entry.isToday) && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        entry.isSpike ? 'bg-tertiary' : 'bg-primary animate-pulse'
                      }`}
                    />
                  )}
                </div>
                <span className="text-[10px] font-heading font-semibold tabular-nums truncate w-full">
                  {formatCellShort(entry.amount)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Callout + Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-surface-container-highest">
        {activeEntry && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-heading text-label-sm">
            <span className="text-primary font-semibold shrink-0 tabular-nums">
              {monthShort} {String(activeEntry.day).padStart(2, '0')}:
            </span>
            <span className="truncate">
              <strong className="tabular-nums">{formatINR(activeEntry.amount)}</strong> across{' '}
              {activeEntry.txCount} {activeEntry.txCount === 1 ? 'transaction' : 'transactions'} (
              {activeEntry.note})
            </span>
          </div>
        )}

        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-heading shrink-0">
          <span>0</span>
          <span className="w-3 h-3 rounded-sm bg-surface-container-high" />
          <span className="w-3 h-3 rounded-sm bg-primary-container/20" />
          <span className="w-3 h-3 rounded-sm bg-primary-container/40" />
          <span className="w-3 h-3 rounded-sm bg-primary-container/60" />
          <span className="w-3 h-3 rounded-sm bg-tertiary-container/50" />
          <span>₹45k+</span>
        </div>
      </div>
    </section>
  );
}
