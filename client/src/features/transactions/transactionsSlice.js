import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

function extractErr(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

function adjustTotalsForTx(totals, tx, sign) {
  const amt = Number(tx.amount) || 0;
  if (tx.type === 'income') {
    totals.inflow += sign * amt;
  } else {
    totals.outflow += sign * amt;
  }
  totals.net = totals.inflow - totals.outflow;
}

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchTransactions',
  async (params = {}, { rejectWithValue }) => {
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
      );
      const res = await api.get('/transactions', { params: cleanParams });
      return res.data.data;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to load transactions'));
    }
  }
);

export const createTransaction = createAsyncThunk(
  'transactions/createTransaction',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post('/transactions', payload);
      return res.data.data.transaction;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to create transaction'));
    }
  }
);

export const updateTransaction = createAsyncThunk(
  'transactions/updateTransaction',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/transactions/${id}`, updates);
      return res.data.data.transaction;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to update transaction'));
    }
  }
);

export const deleteTransaction = createAsyncThunk(
  'transactions/deleteTransaction',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/transactions/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(extractErr(err, 'Failed to delete transaction'));
    }
  }
);

const initialState = {
  items: [],
  pagination: { page: 1, limit: 8, total: 0, totalPages: 1 },
  totals: { inflow: 0, outflow: 0, net: 0 },
  counts: { all: 0, income: 0, expense: 0 },
  loading: false,
  error: null,
  snapshots: {},
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.pagination = action.payload.pagination;
        state.totals = action.payload.totals;
        state.counts = action.payload.counts;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Optimistic Create
      .addCase(createTransaction.pending, (state, action) => {
        const tempId = `temp-${action.meta.requestId}`;
        const optimisticTx = {
          _id: tempId,
          ...action.meta.arg,
          date: action.meta.arg.date || new Date().toISOString(),
          isOptimistic: true,
        };
        state.snapshots[action.meta.requestId] = {
          tempId,
          tx: optimisticTx,
        };
        state.items.unshift(optimisticTx);
        adjustTotalsForTx(state.totals, optimisticTx, 1);
        state.counts.all += 1;
        state.counts[optimisticTx.type] += 1;
        state.pagination.total += 1;
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        const snap = state.snapshots[action.meta.requestId];
        if (snap) {
          const idx = state.items.findIndex((t) => t._id === snap.tempId);
          if (idx !== -1) {
            state.items[idx] = action.payload;
          }
          delete state.snapshots[action.meta.requestId];
        }
      })
      .addCase(createTransaction.rejected, (state, action) => {
        const snap = state.snapshots[action.meta.requestId];
        if (snap) {
          state.items = state.items.filter((t) => t._id !== snap.tempId);
          adjustTotalsForTx(state.totals, snap.tx, -1);
          state.counts.all = Math.max(0, state.counts.all - 1);
          state.counts[snap.tx.type] = Math.max(0, state.counts[snap.tx.type] - 1);
          state.pagination.total = Math.max(0, state.pagination.total - 1);
          delete state.snapshots[action.meta.requestId];
        }
      })

      // Optimistic Update
      .addCase(updateTransaction.pending, (state, action) => {
        const { id, updates } = action.meta.arg;
        const idx = state.items.findIndex((t) => t._id === id);
        if (idx !== -1) {
          const prevTx = { ...state.items[idx] };
          state.snapshots[action.meta.requestId] = { idx, prevTx };
          adjustTotalsForTx(state.totals, prevTx, -1);
          const nextTx = { ...prevTx, ...updates };
          state.items[idx] = nextTx;
          adjustTotalsForTx(state.totals, nextTx, 1);
        }
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const snap = state.snapshots[action.meta.requestId];
        const updated = action.payload;
        const idx = state.items.findIndex((t) => t._id === updated._id);
        if (idx !== -1) {
          state.items[idx] = updated;
        }
        if (snap) delete state.snapshots[action.meta.requestId];
      })
      .addCase(updateTransaction.rejected, (state, action) => {
        const snap = state.snapshots[action.meta.requestId];
        if (snap) {
          const idx = state.items.findIndex((t) => t._id === snap.prevTx._id);
          if (idx !== -1) {
            adjustTotalsForTx(state.totals, state.items[idx], -1);
            state.items[idx] = snap.prevTx;
            adjustTotalsForTx(state.totals, snap.prevTx, 1);
          }
          delete state.snapshots[action.meta.requestId];
        }
      })

      // Optimistic Delete
      .addCase(deleteTransaction.pending, (state, action) => {
        const id = action.meta.arg;
        const idx = state.items.findIndex((t) => t._id === id);
        if (idx !== -1) {
          const prevTx = { ...state.items[idx] };
          state.snapshots[action.meta.requestId] = { idx, prevTx };
          state.items.splice(idx, 1);
          adjustTotalsForTx(state.totals, prevTx, -1);
          state.counts.all = Math.max(0, state.counts.all - 1);
          state.counts[prevTx.type] = Math.max(0, state.counts[prevTx.type] - 1);
          state.pagination.total = Math.max(0, state.pagination.total - 1);
        }
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        delete state.snapshots[action.meta.requestId];
      })
      .addCase(deleteTransaction.rejected, (state, action) => {
        const snap = state.snapshots[action.meta.requestId];
        if (snap) {
          state.items.splice(Math.min(snap.idx, state.items.length), 0, snap.prevTx);
          adjustTotalsForTx(state.totals, snap.prevTx, 1);
          state.counts.all += 1;
          state.counts[snap.prevTx.type] += 1;
          state.pagination.total += 1;
          delete state.snapshots[action.meta.requestId];
        }
      });
  },
});

export default transactionsSlice.reducer;
