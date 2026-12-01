import {
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  Utensils,
  Star,
  Lock,
} from 'lucide-react';

export default function AuthBrandShowcase() {
  return (
    <section className="w-full lg:w-1/2 relative p-6 sm:p-8 lg:p-14 flex flex-col justify-between overflow-hidden bg-surface-container-lowest border-b lg:border-b-0 lg:border-r border-white/[0.06]">
      {/* Ambient Lighting Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full bg-secondary-container/20 blur-[130px] pointer-events-none" />

      {/* Top Brand Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary-container to-secondary-container flex items-center justify-center shadow-lg shadow-primary/20">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-surface-container-lowest"
            >
              <path
                d="M6 15.5C6 17.433 8.686 19 12 19C15.314 19 18 17.433 18 15.5C18 13.567 15.314 12 12 12C8.686 12 6 10.433 6 8.5C6 6.567 8.686 5 12 5C15.314 5 18 6.567 18 8.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path d="M12 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-headline-md tracking-tight text-on-surface font-bold">
              Spendora
            </span>
            <span className="px-2 py-0.5 rounded-full bg-secondary-container/40 text-secondary-fixed text-label-sm font-heading border border-secondary-fixed/20 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>AI Wealth</span>
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-heading text-label-sm">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>INR Telemetry Live</span>
        </div>
      </div>

      {/* Main Showcase Center */}
      <div className="relative z-10 my-auto py-8 lg:py-10 max-w-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container text-primary font-heading text-label-sm mb-5">
          <ShieldCheck className="w-4 h-4" />
          <span>Next-Gen Financial Sentinel</span>
        </div>

        <h1 className="font-heading text-display-mobile sm:text-display tracking-tight text-on-surface leading-tight mb-4">
          Autonomous Wealth Intelligence for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-fixed to-secondary">
            High-Growth
          </span>{' '}
          Individuals.
        </h1>

        <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant mb-6 lg:mb-8 max-w-lg">
          Log daily spends in seconds, track real-time cash burn, and let Gemini-powered insights safeguard your savings trajectory in Indian Rupees.
        </p>

        {/* Floating Glassmorphic Telemetry Mockup (hidden on very small phones for clean mobile fold) */}
        <div className="hidden sm:block relative w-full rounded-2xl bg-surface-container/90 backdrop-blur-md border border-white/[0.08] p-5 lg:p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/30">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-surface-bright flex items-center justify-center font-heading text-label-md text-primary font-bold">
                AM
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-heading text-label-md text-on-surface">
                  <span>Aarav Mehta</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                </div>
                <span className="font-body text-xs text-on-surface-variant">
                  Portfolio Active • HDFC • ICICI
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-heading text-label-sm text-on-surface-variant uppercase tracking-wider block">
                Net Wealth
              </span>
              <div className="flex items-center gap-2 justify-end tabular-nums">
                <span className="font-heading text-tabular-lg text-on-surface font-bold">
                  ₹34,82,450
                </span>
                <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-heading text-label-sm">
                  +6.5%
                </span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-container-high/80 mb-4 flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-secondary-container/40 text-secondary-fixed shrink-0">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="font-heading text-label-sm text-secondary-fixed">
                  Autonomous Sweep Sentinel
                </span>
                <span className="text-[10px] font-heading text-on-surface-variant">2m ago</span>
              </div>
              <p className="font-body text-xs text-on-surface mt-0.5">
                Detected <span className="text-primary font-semibold">₹18,000</span> idle surplus.
                Route to Kyoto Trip SIP (<span className="text-primary font-semibold">+7.8%</span>{' '}
                projected yield).
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-heading text-label-sm text-on-surface-variant flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-tertiary" />
                Food &amp; Dining Dynamic Cap
              </span>
              <span className="font-heading text-tabular-sm text-tertiary tabular-nums">
                115% Breached
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-bright overflow-hidden flex">
              <div className="h-full bg-primary" style={{ width: '75%' }} />
              <div className="h-full bg-tertiary rounded-r-full" style={{ width: '25%' }} />
            </div>
            <div className="flex justify-between items-center mt-2 text-[11px] text-on-surface-variant">
              <span>Smart Budget Thresholds</span>
              <span className="text-primary font-heading text-label-sm">Safe Margin Restored</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Metrics & Security Row */}
      <div className="relative z-10 pt-2 lg:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2.5 overflow-hidden">
            <div className="h-8 w-8 rounded-full ring-2 ring-surface-container-lowest bg-surface-bright flex items-center justify-center text-xs text-on-surface font-semibold">
              VK
            </div>
            <div className="h-8 w-8 rounded-full ring-2 ring-surface-container-lowest bg-surface-container-high flex items-center justify-center text-xs text-primary font-semibold">
              PS
            </div>
            <div className="h-8 w-8 rounded-full ring-2 ring-surface-container-lowest bg-secondary-container flex items-center justify-center text-xs text-on-secondary-container font-semibold">
              NM
            </div>
            <div className="h-8 w-8 rounded-full ring-2 ring-surface-container-lowest bg-surface-container-highest flex items-center justify-center text-[10px] text-on-surface font-medium">
              +18k
            </div>
          </div>
          <div>
            <div className="flex items-center text-primary text-xs gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
              ))}
              <span className="ml-1.5 font-heading text-label-sm text-on-surface font-semibold">
                4.9/5
              </span>
            </div>
            <p className="font-body text-[11px] text-on-surface-variant">
              Built for Indian students &amp; young professionals
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-heading">
          <Lock className="w-3.5 h-3.5 text-primary" />
          <span>httpOnly JWT • Private Ledger</span>
        </div>
      </div>
    </section>
  );
}
