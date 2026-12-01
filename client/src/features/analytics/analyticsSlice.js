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

function extractErr(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

export const fetchAnalyticsTrends = createAsyncThunk(
  'analytics/fetchTrends',
  async ({ month, range }, { rejectWithValue }) => {
    try {
      const res = await api.get('/analytics/trends', { params: { month, range } });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to load analytics trends'));
    }
  }
);

export const fetchAnalyticsCategories = createAsyncThunk(
  'analytics/fetchCategories',
  async (month, { rejectWithValue }) => {
    try {
      const res = await api.get('/analytics/categories', { params: { month } });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to load category analytics'));
    }
  }
);

const initialState = {
  trendsData: null,
  categoriesData: null,
  loading: false,
  error: null,
  stale: true,
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsTrends.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalyticsTrends.fulfilled, (state, action) => {
        state.loading = false;
        state.trendsData = action.payload;
        state.stale = false;
      })
      .addCase(fetchAnalyticsTrends.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAnalyticsCategories.fulfilled, (state, action) => {
        state.categoriesData = action.payload;
      })
      .addCase(fetchAnalyticsCategories.rejected, (state, action) => {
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

export default analyticsSlice.reducer;
