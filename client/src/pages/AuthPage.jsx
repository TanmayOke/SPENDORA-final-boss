import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg bg-surface-container border border-white/[0.08] shadow-card p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-md bg-emerald/15 text-primary flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-heading text-headline-md text-on-surface">
              Spendora Sign In / Register
            </h1>
            <p className="text-label-sm font-heading text-secondary">Scheduled: Phase 7 &amp; 8</p>
          </div>
        </div>
        <p className="text-body-md text-on-surface-variant">
          The split-screen authentication page with Login/Register toggle and httpOnly JWT cookie integration will be implemented in Phases 7 and 8.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
