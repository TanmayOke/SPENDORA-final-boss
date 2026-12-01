import { createSlice } from '@reduxjs/toolkit';

const now = new Date();
const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

const initialState = {
  selectedMonth: defaultMonth === '2026-12' ? '2026-11' : defaultMonth,
  sidebarCollapsed: false,
  mobileDrawerOpen: false,
  addTransactionModalOpen: false,
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedMonth(state, action) {
      state.selectedMonth = action.payload;
    },
    shiftSelectedMonth(state, action) {
      const delta = action.payload;
      const [yearStr, monthStr] = state.selectedMonth.split('-');
      const date = new Date(Number(yearStr), Number(monthStr) - 1 + delta, 1);
      state.selectedMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMobileDrawerOpen(state, action) {
      state.mobileDrawerOpen = action.payload;
    },
    setAddTransactionModalOpen(state, action) {
      state.addTransactionModalOpen = action.payload;
    },
    addToast(state, action) {
      const { id, type = 'info', message } = action.payload;
      state.toasts.push({
        id: id || `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        message,
      });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  setSelectedMonth,
  shiftSelectedMonth,
  toggleSidebar,
  setMobileDrawerOpen,
  setAddTransactionModalOpen,
  addToast,
  removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
