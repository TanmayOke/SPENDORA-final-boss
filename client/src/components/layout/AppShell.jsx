import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X, Sparkles } from 'lucide-react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileTabBar from './MobileTabBar';
import {
  shiftSelectedMonth,
  toggleSidebar,
  setAddTransactionModalOpen,
} from '../../features/ui/uiSlice';

export default function AppShell() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { selectedMonth, sidebarCollapsed, addTransactionModalOpen } = useSelector(
    (state) => state.ui
  );
  const showPlaceholderModal = addTransactionModalOpen && pathname !== '/transactions';

  useEffect(() => {
    if (!showPlaceholderModal) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        dispatch(setAddTransactionModalOpen(false));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPlaceholderModal, dispatch]);

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => dispatch(toggleSidebar())}
      />

      <div
        className={`transition-all duration-200 ${
          sidebarCollapsed ? 'md:pl-[76px]' : 'md:pl-[240px]'
        }`}
      >
        <TopBar
          selectedMonth={selectedMonth}
          onShiftMonth={(delta) => dispatch(shiftSelectedMonth(delta))}
          onAddTransaction={() => dispatch(setAddTransactionModalOpen(true))}
          sidebarCollapsed={sidebarCollapsed}
        />

        <main className="w-full pt-20 pb-24 md:pt-24 md:pb-10 px-4 md:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
          <Outlet />
        </main>
      </div>

      <MobileTabBar onAddTransaction={() => dispatch(setAddTransactionModalOpen(true))} />

      {/* Placeholder Modal for routes without an inline Add Transaction drawer yet */}
      {showPlaceholderModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-add-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => dispatch(setAddTransactionModalOpen(false))}
        >
          <div
            className="w-full max-w-md rounded-lg bg-card border border-white/[0.08] p-6 shadow-popover"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-md bg-emerald/15 text-primary flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 id="quick-add-title" className="font-heading text-headline-md text-on-surface">
                  Add Transaction
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => dispatch(setAddTransactionModalOpen(false))}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-highlight transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-body-md text-on-surface-variant mb-5">
              The full Add/Edit Transaction slide-over with category chips and AI auto-categorization will be implemented in Phase 3.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => dispatch(setAddTransactionModalOpen(false))}
                className="px-4 py-2 rounded-md bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
