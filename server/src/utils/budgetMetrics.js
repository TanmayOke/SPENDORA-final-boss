import mongoose from 'mongoose';
import { Budget } from '../models/Budget.js';
import { Transaction } from '../models/Transaction.js';

export function getMonthRangeUTC(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
  const end = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
  return { start, end };
}

export function getCurrentMonthKeyUTC() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
}

/**
 * Computes monthly budgets enriched with real spent totals aggregated from user transactions.
 */
export async function computeMonthlyBudgets(rawUserId, monthKey) {
  const userId = new mongoose.Types.ObjectId(rawUserId);
  const { start, end } = getMonthRangeUTC(monthKey);

  const [budgets, spentAgg] = await Promise.all([
    Budget.find({ user: userId, month: monthKey }).sort({ category: 1 }).lean(),
    Transaction.aggregate([
      {
        $match: {
          user: userId,
          type: 'expense',
          date: { $gte: start, $lt: end },
        },
      },
      {
        $group: {
          _id: '$category',
          spent: { $sum: '$amount' },
        },
      },
    ]),
  ]);

  const spentByCategory = new Map(spentAgg.map((row) => [row._id, row.spent]));

  const items = budgets.map((b) => {
    const spent = spentByCategory.get(b.category) || 0;
    const pct = b.limit > 0 ? Number(((spent / b.limit) * 100).toFixed(1)) : 0;
    const status = pct >= 100 ? 'over' : pct >= 80 ? 'near' : 'ok';
    return {
      ...b,
      spent,
      pct,
      status,
    };
  });

  const totalCeiling = items.reduce((sum, b) => sum + b.limit, 0);
  const totalBudgetedSpent = items.reduce((sum, b) => sum + b.spent, 0);

  return {
    month: monthKey,
    totalCeiling,
    totalSpent: totalBudgetedSpent,
    items,
  };
}
