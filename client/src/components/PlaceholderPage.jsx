import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatMonthLabel } from '../utils/formatters';

export default function PlaceholderPage({
  eyebrow,
  title,
  description,
  phaseLabel,
  highlights = [],
  actionTo,
  actionLabel,
}) {
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-6"
    >
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-on-surface-variant font-heading text-label-sm uppercase tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            {formatMonthLabel(selectedMonth)} {title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            {description}
          </p>
        </div>

        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-secondary-container/25 border border-secondary-container/40 text-secondary font-heading text-label-sm">
          {phaseLabel}
        </span>
      </section>

      <section className="rounded-lg bg-surface-container border border-white/[0.07] shadow-card p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
          <div>
            <h2 className="font-heading text-headline-md text-on-surface">
              App Shell Ready
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Design tokens, navigation chrome, and Redux month state are wired for this view.
            </p>
          </div>
          {actionTo && actionLabel && (
            <Link
              to={actionTo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface-container-high hover:bg-highlight border border-white/[0.08] text-on-surface font-heading text-label-md transition-colors self-start"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </Link>
          )}
        </div>

        {highlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-md bg-surface-container-low border border-white/[0.06] px-4 py-3 text-body-md text-on-surface-variant"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
