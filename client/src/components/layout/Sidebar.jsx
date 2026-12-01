import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LayoutGrid,
  ReceiptText,
  Target,
  BarChart3,
  Sparkles,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { logoutUser } from '../../features/auth/authSlice';
import { addToast } from '../../features/ui/uiSlice';

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/budgets', label: 'Budgets & Goals', icon: Target },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/ai-insights', label: 'AI Insights', icon: Sparkles, badge: '3 New', isAi: true },
];

function SpendoraLogoMark() {
  return (
    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-bright/25 to-emerald/10 border border-emerald/30 flex items-center justify-center shrink-0 shadow-emerald-glow">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-primary"
      >
        <path
          d="M6 15.5C6 17.433 8.686 19 12 19C15.314 19 18 17.433 18 15.5C18 13.567 15.314 12 12 12C8.686 12 6 10.433 6 8.5C6 6.567 8.686 5 12 5C15.314 5 18 6.567 18 8.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M12 3V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
      </svg>
    </div>
  );
}

export default function Sidebar({ collapsed, onToggleCollapse }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const displayName = user?.name || 'Aarav Mehta';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(addToast({ type: 'info', message: 'Signed out of Spendora.' }));
    navigate('/auth', { replace: true });
  };

  return (
    <aside
      aria-label="Primary Navigation"
      className={`hidden md:flex fixed left-0 top-0 h-full bg-surface-container-low border-r border-white/[0.07] z-40 flex-col justify-between transition-all duration-200 ${
        collapsed ? 'w-[76px]' : 'w-[240px]'
      }`}
    >
      <div className="flex flex-col">
        {/* Brand Header */}
        <div
          className={`h-16 flex items-center border-b border-white/[0.07] ${
            collapsed ? 'px-3 justify-center' : 'px-4 justify-between'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <SpendoraLogoMark />
            {!collapsed && (
              <>
                <span className="font-heading text-headline-md font-bold tracking-tight text-on-surface truncate">
                  Spendora
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-container/35 text-secondary text-[11px] font-heading font-semibold whitespace-nowrap">
                  AI Wealth
                </span>
              </>
            )}
          </div>
          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {collapsed && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/50"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1.5 px-3 mt-4">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge, isAi }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center ${
                  collapsed ? 'justify-center px-2.5' : 'justify-between px-3.5'
                } py-2.5 rounded-xl font-heading text-label-md transition-all focus:outline-none focus:ring-2 focus:ring-emerald/50 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-emerald-glow'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${
                        isAi && !isActive ? 'text-secondary' : ''
                      }`}
                    />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </div>
                  {!collapsed && badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-heading font-semibold ${
                        isActive
                          ? 'bg-on-primary-container/15 text-on-primary-container'
                          : 'bg-secondary-container/40 text-secondary'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom User Card */}
      <div className="p-3">
        <div
          className={`flex items-center rounded-xl bg-surface-container border border-white/[0.07] ${
            collapsed ? 'justify-center p-2' : 'justify-between p-2.5'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald/30 to-violet/30 border border-white/15 flex items-center justify-center text-label-sm font-heading text-on-surface shrink-0">
              {initials || 'AM'}
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-heading text-label-md text-on-surface truncate">
                  {displayName}
                </span>
                <span className="font-heading text-label-sm text-primary truncate">
                  {user?.email || 'Pro AI Member'}
                </span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="p-1.5 rounded-lg text-on-surface-variant hover:text-rose hover:bg-rose/10 transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-rose/50"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
