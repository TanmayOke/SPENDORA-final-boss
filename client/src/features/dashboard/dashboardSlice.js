import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
} from '../transactions/transactionsSlice';
import {
  createBudget,
  deleteBudget,
  updateBudget,
} from '../budgets/budgetsSlice';

export const fetchDashboardSummary = createAsyncThunk(
  'dashboard/fetchSummary',
  async (month, { rejectWithValue }) => {
    try {
      const res = await api.get('/dashboard/summary', { params: { month } });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || err?.message || 'Failed to load dashboard summary'
      );
    }
  }
);

const initialState = {
  summaryData: null,
  loading: false,
  error: null,
  stale: true,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summaryData = action.payload;
        state.stale = false;
      })
      .addCase(fetchDashboardSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTransaction.fulfilled, (state) => {
        state.stale = true;
      })
      .addCase(updateTransaction.fulfilled, (state) => {
        state.stale = true;
      })
      .addCase(deleteTransaction.fulfilled, (state) => {
        state.stale = true;
      })
      .addCase(createBudget.fulfilled, (state) => {
        state.stale = true;
      })
      .addCase(updateBudget.fulfilled, (state) => {
        state.stale = true;
      })
      .addCase(deleteBudget.fulfilled, (state) => {
        state.stale = true;
      });
  },
});

export default dashboardSlice.reducer;
