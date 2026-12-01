import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  ChevronRight,
  ChevronLeft,
  Calendar,
  Plus,
  Bell,
  LogOut,
  BarChart3,
} from 'lucide-react';
import { formatMonthLabel, formatMonthShort } from '../../utils/formatters';
import { logoutUser } from '../../features/auth/authSlice';
import { addToast } from '../../features/ui/uiSlice';

const ROUTE_TITLES = {
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/budgets': 'Budgets & Goals',
  '/analytics': 'Analytics',
  '/ai-insights': 'AI Insights',
};

export default function TopBar({
  selectedMonth,
  onShiftMonth,
  onAddTransaction,
  sidebarCollapsed,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pageTitle = ROUTE_TITLES[pathname] || 'Overview';

  const handleMobileLogout = async () => {
    await dispatch(logoutUser());
    dispatch(addToast({ type: 'info', message: 'Signed out of Spendora.' }));
    navigate('/auth', { replace: true });
  };

  return (
    <>
      {/* Desktop & Tablet Top Bar */}
      <header
        className={`hidden md:flex fixed top-0 right-0 h-16 bg-surface-container-low/80 backdrop-blur-xl border-b border-white/[0.07] z-30 items-center justify-between px-6 lg:px-8 transition-all duration-200 ${
          sidebarCollapsed ? 'left-[76px]' : 'left-[240px]'
        }`}
      >
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-label-sm font-heading">
          <Link
            to="/"
            className="text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Finances
          </Link>
          <ChevronRight className="w-4 h-4 text-on-surface-variant" />
          <span className="text-on-surface text-label-md font-semibold">{pageTitle}</span>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* Month Selector */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-surface-container border border-white/[0.07] text-on-surface font-heading text-label-md">
            <button
              type="button"
              onClick={() => onShiftMonth(-1)}
              aria-label="Previous month"
              className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 px-1.5 min-w-[144px] justify-center">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <span className="whitespace-nowrap">{formatMonthLabel(selectedMonth)}</span>
            </div>
            <button
              type="button"
              onClick={() => onShiftMonth(1)}
              aria-label="Next month"
              className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* AI Active Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-label-sm font-heading">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Spendora AI active • synced</span>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onAddTransaction}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md shadow-emerald-cta transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald/60"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Transaction</span>
          </button>
        </div>
      </header>

      {/* Mobile Top Bar (< 768px) matching design/mobile-dashboard.png */}
      <header className="flex md:hidden fixed top-0 inset-x-0 h-16 z-40 bg-surface/90 backdrop-blur-xl border-b border-white/[0.07] px-4 items-center justify-between pt-safe">
        <div className="flex items-center gap-2 min-w-0">
          <Link to="/" className="flex items-center gap-1.5">
            <span className="font-heading text-headline-md font-bold tracking-tight text-on-surface">
              Spendora
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-secondary-container/40 text-secondary text-[10px] font-heading font-semibold uppercase tracking-wider">
              AI
            </span>
          </Link>
          <span className="text-outline-variant text-xs">•</span>
          <button
            type="button"
            onClick={() => onShiftMonth(-1)}
            aria-label="Cycle month"
            className="font-heading text-label-sm text-on-surface-variant hover:text-on-surface truncate"
          >
            {formatMonthShort(selectedMonth)}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            to="/analytics"
            aria-label="Analytics"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <BarChart3 className="w-5 h-5" />
          </Link>
          <button
            type="button"
            aria-label="Notifications"
            className="w-10 h-10 relative rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary ring-2 ring-surface" />
          </button>
          <button
            type="button"
            onClick={handleMobileLogout}
            aria-label="Sign out"
            title="Sign out"
            className="w-8 h-8 rounded-full bg-surface-container border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-rose transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>
    </>
  );
}
