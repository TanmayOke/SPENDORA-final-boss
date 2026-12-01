import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import authReducer from '../features/auth/authSlice';
import transactionsReducer from '../features/transactions/transactionsSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import budgetsReducer from '../features/budgets/budgetsSlice';
import analyticsReducer from '../features/analytics/analyticsSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    transactions: transactionsReducer,
    dashboard: dashboardReducer,
    budgets: budgetsReducer,
    analytics: analyticsReducer,
  },
});
