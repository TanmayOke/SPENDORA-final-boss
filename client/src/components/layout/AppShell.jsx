import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileTabBar from './MobileTabBar';
import TransactionSlideOver from '../../features/transactions/TransactionSlideOver';
import {
  addToast,
  shiftSelectedMonth,
  toggleSidebar,
  setAddTransactionModalOpen,
} from '../../features/ui/uiSlice';
import { createTransaction } from '../../features/transactions/transactionsSlice';
import { fetchDashboardSummary } from '../../features/dashboard/dashboardSlice';

export default function AppShell() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { selectedMonth, sidebarCollapsed, addTransactionModalOpen } = useSelector(
    (state) => state.ui
  );
  const showGlobalDrawer = addTransactionModalOpen && pathname !== '/transactions';

  const handleGlobalCreate = async (payload) => {
    dispatch(setAddTransactionModalOpen(false));
    const res = await dispatch(
      createTransaction({
        type: payload.type,
        amount: payload.amount,
        category: payload.category,
        note: payload.note,
        date: payload.date,
        paymentMethod: payload.paymentMethod,
      })
    );
    if (createTransaction.fulfilled.match(res)) {
      dispatch(addToast({ type: 'success', message: 'Transaction added to ledger.' }));
      dispatch(fetchDashboardSummary(selectedMonth));
    } else {
      dispatch(
        addToast({ type: 'error', message: res.payload || 'Failed to save transaction.' })
      );
    }
  };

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

      <TransactionSlideOver
        open={showGlobalDrawer}
        editingTx={null}
        onClose={() => dispatch(setAddTransactionModalOpen(false))}
        onSave={handleGlobalCreate}
      />
    </div>
  );
}
