import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { INITIAL_AI_INSIGHTS } from '../features/ai/mockAiData';
import InsightsHero from '../features/ai/InsightsHero';
import InsightCard from '../features/ai/InsightCard';
import InsightsSkeleton from '../features/ai/InsightsSkeleton';
import AskSpendoraChat from '../features/ai/AskSpendoraChat';

const FILTER_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'leakage', label: 'Overspend & Leakage' },
  { id: 'wealth', label: 'Wealth Sweep' },
  { id: 'subscription', label: 'Subscription' },
];

export default function AIInsightsPage() {
  const selectedMonth = useSelector((state) => state.ui.selectedMonth);
  const [insights] = useState(INITIAL_AI_INSIGHTS);
  const [filterType, setFilterType] = useState('all');
  const [generating, setGenerating] = useState(false);
  const [appliedIds, setAppliedIds] = useState({});
  const [lastUpdated, setLastUpdated] = useState('today at 08:42 PM');

  const visibleInsights = useMemo(() => {
    if (filterType === 'all') return insights;
    return insights.filter((item) => item.filterType === filterType);
  }, [insights, filterType]);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setLastUpdated(
        `just now (${new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        })})`
      );
    }, 900);
  };

  const handleApplyAction = (id) => {
    setAppliedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col w-full gap-6"
    >
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-secondary font-heading text-label-sm uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous Wealth Intelligence</span>
            <span className="text-on-surface-variant/40">•</span>
            <span className="text-on-surface-variant font-normal">Spendora Advisor</span>
          </div>
          <h1 className="font-heading text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight font-bold">
            AI Insights &amp; Strategic Advisor
          </h1>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto bg-surface-container border border-white/[0.07] px-3 py-1.5 rounded-xl shadow-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-heading text-label-sm text-on-surface-variant">Live Synchronized</span>
          <span className="font-heading text-[11px] text-on-surface px-1.5 py-0.5 bg-surface-container-high rounded">
            INR Ledger
          </span>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Hero + Insight Cards */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          <InsightsHero
            selectedMonth={selectedMonth}
            insightCount={insights.length}
            lastUpdated={lastUpdated}
            generating={generating}
            onGenerate={handleGenerate}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-heading text-headline-md text-on-surface font-semibold tracking-tight">
                Actionable Insights &amp; Detections
              </h3>
              <p className="font-heading text-label-sm text-on-surface-variant mt-0.5">
                Synthesized from aggregated monthly spending patterns
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {FILTER_CHIPS.map((chip) => {
                const count =
                  chip.id === 'all'
                    ? insights.length
                    : insights.filter((i) => i.filterType === chip.id).length;
                const active = filterType === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setFilterType(chip.id)}
                    className={`px-3 py-1 rounded-full font-heading text-label-sm whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-primary-container text-on-primary-container shadow-sm'
                        : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {chip.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {generating ? (
            <InsightsSkeleton />
          ) : (
            <div className="flex flex-col gap-4">
              {visibleInsights.map((insight, idx) => (
                <InsightCard
                  key={insight._id}
                  insight={insight}
                  index={idx}
                  applied={Boolean(appliedIds[insight._id])}
                  onApply={handleApplyAction}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: Ask Spendora Chat */}
        <div className="lg:col-span-5 xl:col-span-4">
          <AskSpendoraChat />
        </div>
      </div>
    </motion.div>
  );
}
