import mongoose from 'mongoose';
import { Transaction } from '../models/Transaction.js';
import { CATEGORY_COLORS } from '../constants/categories.js';
import { computeMonthlyBudgets } from '../utils/budgetMetrics.js';

function getCurrentMonthKey() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
}

function shiftMonthKey(monthKey, delta) {
  const [year, month] = monthKey.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1 + delta, 1));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
}

function getMonthRange(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
  const end = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
  return { start, end };
}

function getMonthShortLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-IN', {
    month: 'short',
    timeZone: 'UTC',
  });
}

function pctChange(current, previous) {
  if (!previous) return current > 0 ? 100 : 0;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export async function getDashboardSummary(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        data: null,
        message: 'Database is not connected. Configure MONGO_URI and ensure MongoDB is running.',
      });
    }

    const month = req.query.month || getCurrentMonthKey();
    const prevMonth = shiftMonthKey(month, -1);
    const sixMonthStartKey = shiftMonthKey(month, -5);

    const { start: monthStart, end: monthEnd } = getMonthRange(month);
    const { start: windowStart } = getMonthRange(sixMonthStartKey);
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const [overallAgg, windowSeriesAgg, categoryAgg, recentTransactions, monthTxCount, budgetsSummary] =
      await Promise.all([
        Transaction.aggregate([
          { $match: { user: userId, date: { $lt: monthEnd } } },
          {
            $group: {
              _id: '$type',
              total: { $sum: '$amount' },
              count: { $sum: 1 },
            },
          },
        ]),
        Transaction.aggregate([
          {
            $match: {
              user: userId,
              date: { $gte: windowStart, $lt: monthEnd },
            },
          },
          {
            $group: {
              _id: {
                month: {
                  $dateToString: { format: '%Y-%m', date: '$date', timezone: 'UTC' },
                },
                type: '$type',
              },
              total: { $sum: '$amount' },
            },
          },
        ]),
        Transaction.aggregate([
          {
            $match: {
              user: userId,
              type: 'expense',
              date: { $gte: monthStart, $lt: monthEnd },
            },
          },
          {
            $group: {
              _id: '$category',
              amount: { $sum: '$amount' },
            },
          },
          { $sort: { amount: -1 } },
        ]),
        Transaction.find({
          user: userId,
          date: { $gte: monthStart, $lt: monthEnd },
        })
          .sort({ date: -1, createdAt: -1 })
          .limit(5)
          .lean(),
        Transaction.countDocuments({
          user: userId,
          date: { $gte: monthStart, $lt: monthEnd },
        }),
        computeMonthlyBudgets(req.user._id, month),
      ]);

    const overallIncome = overallAgg.find((r) => r._id === 'income')?.total || 0;
    const overallExpense = overallAgg.find((r) => r._id === 'expense')?.total || 0;
    const totalBalance = overallIncome - overallExpense;

    const seriesMap = new Map();
    for (let i = -5; i <= 0; i += 1) {
      const mKey = shiftMonthKey(month, i);
      seriesMap.set(mKey, {
        month: mKey,
        label: getMonthShortLabel(mKey),
        income: 0,
        expenses: 0,
        surplus: 0,
        isCurrent: i === 0,
      });
    }

    for (const row of windowSeriesAgg) {
      const entry = seriesMap.get(row._id.month);
      if (!entry) continue;
      if (row._id.type === 'income') entry.income = row.total;
      if (row._id.type === 'expense') entry.expenses = row.total;
    }

    const cashflowSeries = Array.from(seriesMap.values()).map((pt) => ({
      ...pt,
      surplus: pt.income - pt.expenses,
    }));

    const currentData = seriesMap.get(month) || { income: 0, expenses: 0 };
    const prevData = seriesMap.get(prevMonth) || { income: 0, expenses: 0 };

    const income = currentData.income;
    const expenses = currentData.expenses;
    const prevIncome = prevData.income;
    const prevExpenses = prevData.expenses;

    const savingsRate =
      income > 0 ? Number((((income - expenses) / income) * 100).toFixed(1)) : 0;
    const prevSavingsRate =
      prevIncome > 0 ? Number((((prevIncome - prevExpenses) / prevIncome) * 100).toFixed(1)) : 0;

    const prevTotalBalance = totalBalance - (income - expenses);
    const balanceChangePct = pctChange(totalBalance, Math.abs(prevTotalBalance));
    const incomeDeltaAmount = income - prevIncome;
    const expensesChangePct = pctChange(expenses, prevExpenses);
    const savingsRateDeltaPct = Number((savingsRate - prevSavingsRate).toFixed(1));

    const activeMonths = cashflowSeries.filter((p) => p.income > 0 || p.expenses > 0);
    const averageMonthlySurplus = activeMonths.length
      ? Math.round(
          activeMonths.reduce((sum, p) => sum + p.surplus, 0) / activeMonths.length
        )
      : 0;

    const categorySplit = categoryAgg.map((row) => ({
      category: row._id,
      amount: row.amount,
      pct: expenses > 0 ? Math.round((row.amount / expenses) * 100) : 0,
      color: CATEGORY_COLORS[row._id] || '#94a3b8',
    }));

    return res.status(200).json({
      success: true,
      data: {
        month,
        hasData: monthTxCount > 0,
        summary: {
          totalBalance,
          balanceChangePct,
          income,
          incomeDeltaAmount,
          expenses,
          expensesChangePct,
          savingsRate,
          savingsRateDeltaPct,
          savingsBenchmarkPct: 50,
          averageMonthlySurplus,
          totalTransactionsCount: monthTxCount,
          sparklines: {
            balance: cashflowSeries.map((p) => Math.max(0, p.surplus)),
            income: cashflowSeries.map((p) => p.income),
            expenses: cashflowSeries.map((p) => p.expenses),
          },
        },
        cashflowSeries,
        categorySplit,
        recentTransactions,
        budgets: budgetsSummary,
      },
      message: 'Dashboard summary retrieved',
    });
  } catch (err) {
    return next(err);
  }
}
