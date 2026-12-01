import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

function extractErr(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

export const fetchBudgets = createAsyncThunk(
  'budgets/fetchBudgets',
  async (month, { rejectWithValue }) => {
    try {
      const res = await api.get('/budgets', { params: { month } });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to load budgets'));
    }
  }
);

export const createBudget = createAsyncThunk(
  'budgets/createBudget',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post('/budgets', payload);
      return res.data.data.budget;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to create budget'));
    }
  }
);

export const updateBudget = createAsyncThunk(
  'budgets/updateBudget',
  async ({ id, limit }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/budgets/${id}`, { limit });
      return res.data.data.budget;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to update budget'));
    }
  }
);

export const deleteBudget = createAsyncThunk(
  'budgets/deleteBudget',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/budgets/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to delete budget'));
    }
  }
);

export const fetchGoals = createAsyncThunk(
  'budgets/fetchGoals',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/goals');
      return res.data.data.items;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to load savings goals'));
    }
  }
);

export const createGoal = createAsyncThunk(
  'budgets/createGoal',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post('/goals', payload);
      return res.data.data.goal;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to create goal'));
    }
  }
);

export const deleteGoal = createAsyncThunk(
  'budgets/deleteGoal',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/goals/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to delete goal'));
    }
  }
);

export const contributeGoal = createAsyncThunk(
  'budgets/contributeGoal',
  async ({ id, amount }, { rejectWithValue }) => {
    try {
      const res = await api.patch(`/goals/${id}/contribute`, { amount });
      return res.data.data.goal;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to contribute to goal'));
    }
  }
);

const initialState = {
  budgets: [],
  totalCeiling: 0,
  totalSpent: 0,
  goals: [],
  budgetsLoading: false,
  goalsLoading: false,
  error: null,
};

const budgetsSlice = createSlice({
  name: 'budgets',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBudgets.pending, (state) => {
        state.budgetsLoading = true;
        state.error = null;
      })
      .addCase(fetchBudgets.fulfilled, (state, action) => {
        state.budgetsLoading = false;
        state.budgets = action.payload.items;
        state.totalCeiling = action.payload.totalCeiling;
        state.totalSpent = action.payload.totalSpent;
      })
      .addCase(fetchBudgets.rejected, (state, action) => {
        state.budgetsLoading = false;
        state.error = action.payload;
      })
      .addCase(createBudget.fulfilled, (state, action) => {
        state.budgets.push(action.payload);
        state.totalCeiling += action.payload.limit;
        state.totalSpent += action.payload.spent || 0;
      })
      .addCase(updateBudget.fulfilled, (state, action) => {
        const idx = state.budgets.findIndex((b) => b._id === action.payload._id);
        if (idx !== -1) {
          state.budgets[idx] = action.payload;
        }
        state.totalCeiling = state.budgets.reduce((s, b) => s + b.limit, 0);
        state.totalSpent = state.budgets.reduce((s, b) => s + (b.spent || 0), 0);
      })
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.budgets = state.budgets.filter((b) => b._id !== action.payload);
        state.totalCeiling = state.budgets.reduce((s, b) => s + b.limit, 0);
        state.totalSpent = state.budgets.reduce((s, b) => s + (b.spent || 0), 0);
      })
      .addCase(fetchGoals.pending, (state) => {
        state.goalsLoading = true;
        state.error = null;
      })
      .addCase(fetchGoals.fulfilled, (state, action) => {
        state.goalsLoading = false;
        state.goals = action.payload;
      })
      .addCase(fetchGoals.rejected, (state, action) => {
        state.goalsLoading = false;
        state.error = action.payload;
      })
      .addCase(createGoal.fulfilled, (state, action) => {
        state.goals.unshift(action.payload);
      })
      .addCase(deleteGoal.fulfilled, (state, action) => {
        state.goals = state.goals.filter((g) => g._id !== action.payload);
      })
      .addCase(contributeGoal.fulfilled, (state, action) => {
        const idx = state.goals.findIndex((g) => g._id === action.payload._id);
        if (idx !== -1) {
          state.goals[idx] = action.payload;
        }
      });
  },
});

export default budgetsSlice.reducer;
