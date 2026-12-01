import { NavLink } from 'react-router-dom';
import { Wallet, ReceiptText, Plus, PieChart, BrainCircuit } from 'lucide-react';

export default function MobileTabBar({ onAddTransaction }) {
  const navClass = ({ isActive }) =>
    `flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-colors focus:outline-none ${
      isActive ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface-container-lowest/90 backdrop-blur-xl border-t border-white/[0.07] shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
    >
      <div className="flex items-center justify-around h-20 px-2">
        <NavLink to="/" end className={navClass}>
          <Wallet className="w-[21px] h-[21px]" />
          <span className="font-heading text-[11px] leading-tight">Home</span>
        </NavLink>

        <NavLink to="/transactions" className={navClass}>
          <ReceiptText className="w-[21px] h-[21px]" />
          <span className="font-heading text-[11px] leading-tight">Activity</span>
        </NavLink>

        <div className="flex items-center justify-center -mt-5">
          <button
            type="button"
            onClick={onAddTransaction}
            aria-label="Add Transaction"
            className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-[0_4px_20px_-2px_rgba(16,185,129,0.45)] hover:scale-105 active:scale-95 transition-transform focus:outline-none focus:ring-2 focus:ring-emerald/60"
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        <NavLink to="/budgets" className={navClass}>
          <PieChart className="w-[21px] h-[21px]" />
          <span className="font-heading text-[11px] leading-tight">Budgets</span>
        </NavLink>

        <NavLink to="/ai-insights" className={navClass}>
          <div className="relative flex items-center justify-center">
            <BrainCircuit className="w-[21px] h-[21px]" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(208,188,255,0.8)]" />
          </div>
          <span className="font-heading text-[11px] leading-tight">Insights</span>
        </NavLink>
      </div>
    </nav>
  );
}
