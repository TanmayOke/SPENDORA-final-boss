import mongoose from 'mongoose';
import { Transaction } from '../models/Transaction.js';
import { Budget } from '../models/Budget.js';
import {
  getCurrentMonthKeyUTC,
  getMonthRangeUTC,
} from '../utils/budgetMetrics.js';

const BAR_CLASSES = [
  'bg-primary',
  'bg-tertiary-container',
  'bg-secondary',
  'bg-outline',
  'bg-primary/65',
  'bg-surface-container-highest',
];

function shiftMonthKey(monthKey, delta) {
  const [year, month] = monthKey.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1 + delta, 1));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
}

function formatMonthLabelShort(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function ensureDbConnected(res) {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      data: null,
      message: 'Database is not connected. Configure MONGO_URI and ensure MongoDB is running.',
    });
    return false;
  }
  return true;
}

export async function getAnalyticsTrends(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const month = req.query.month || getCurrentMonthKeyUTC();
    const range = req.query.range || '6m';
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const [year, monthNum] = month.split('-').map(Number);
    const { start: monthStart, end: monthEnd } = getMonthRangeUTC(month);
    const prevMonth = shiftMonthKey(month, -1);
    const { start: prevStart, end: prevEnd } = getMonthRangeUTC(prevMonth);

    const daysInMonth = new Date(Date.UTC(year, monthNum, 0)).getUTCDate();
    // Monday-first grid offset: JS getUTCDay() returns 0=Sun..6=Sat -> (day + 6) % 7 gives Mon=0..Sun=6
    const firstWeekday = new Date(Date.UTC(year, monthNum - 1, 1)).getUTCDay();
    const leadingEmptyDays = (firstWeekday + 6) % 7;

    let windowStart = monthStart;
    if (range === '3m') {
      windowStart = getMonthRangeUTC(shiftMonthKey(month, -2)).start;
    } else if (range === '6m') {
      windowStart = getMonthRangeUTC(shiftMonthKey(month, -5)).start;
    } else if (range === '12m') {
      windowStart = getMonthRangeUTC(shiftMonthKey(month, -11)).start;
    } else if (range === 'ytd') {
      windowStart = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
    }

    const [monthlySeriesAgg, dailyExpenseAgg, prevMonthExpenseAgg, monthTxCount] =
      await Promise.all([
        Transaction.aggregate([
          { $match: { user: userId, date: { $gte: windowStart, $lt: monthEnd } } },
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
              _id: { $dayOfMonth: { date: '$date', timezone: 'UTC' } },
              amount: { $sum: '$amount' },
              txCount: { $sum: 1 },
              topNote: { $first: '$note' },
              topCategory: { $first: '$category' },
            },
          },
          { $sort: { _id: 1 } },
        ]),
        Transaction.aggregate([
          {
            $match: {
              user: userId,
              type: 'expense',
              date: { $gte: prevStart, $lt: prevEnd },
            },
          },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ]),
        Transaction.countDocuments({
          user: userId,
          date: { $gte: monthStart, $lt: monthEnd },
        }),
      ]);

    // Build trendSeries
    let trendSeries = [];
    if (range === '30d') {
      const weekBuckets = [
        { label: 'Wk 1 (1–7)', min: 1, max: 7, income: 0, expenses: 0 },
        { label: 'Wk 2 (8–14)', min: 8, max: 14, income: 0, expenses: 0 },
        { label: 'Wk 3 (15–21)', min: 15, max: 21, income: 0, expenses: 0 },
        { label: `Wk 4 (22–${daysInMonth})`, min: 22, max: 31, income: 0, expenses: 0, isCurrent: true },
      ];
      const monthRows = await Transaction.aggregate([
        { $match: { user: userId, date: { $gte: monthStart, $lt: monthEnd } } },
        {
          $group: {
            _id: {
              day: { $dayOfMonth: { date: '$date', timezone: 'UTC' } },
              type: '$type',
            },
            total: { $sum: '$amount' },
          },
        },
      ]);
      for (const r of monthRows) {
        const bucket = weekBuckets.find((b) => r._id.day >= b.min && r._id.day <= b.max);
        if (!bucket) continue;
        if (r._id.type === 'income') bucket.income += r.total;
        else bucket.expenses += r.total;
      }
      trendSeries = weekBuckets.map(({ label, income, expenses, isCurrent }) => ({
        label,
        income,
        expenses,
        isCurrent: Boolean(isCurrent),
      }));
    } else {
      const monthCount =
        range === '3m' ? 3 : range === '12m' ? 12 : range === 'ytd' ? monthNum : 6;
      const map = new Map();
      for (let i = -(monthCount - 1); i <= 0; i += 1) {
        const mKey = shiftMonthKey(month, i);
        map.set(mKey, {
          month: mKey,
          label: formatMonthLabelShort(mKey),
          income: 0,
          expenses: 0,
          isCurrent: i === 0,
        });
      }
      for (const r of monthlySeriesAgg) {
        const entry = map.get(r._id.month);
        if (!entry) continue;
        if (r._id.type === 'income') entry.income = r.total;
        if (r._id.type === 'expense') entry.expenses = r.total;
      }
      trendSeries = Array.from(map.values());
    }

    // Build daily heatmap array + KPIs
    const dayMap = new Map(dailyExpenseAgg.map((d) => [d._id, d]));
    const totalExpenses = dailyExpenseAgg.reduce((sum, d) => sum + d.amount, 0);
    const prevExpenses = prevMonthExpenseAgg[0]?.total || 0;

    let peakDay = null;
    let lowestSpendDay = null;
    for (const d of dailyExpenseAgg) {
      if (!peakDay || d.amount > peakDay.amount) peakDay = d;
      if (d.amount > 0 && (!lowestSpendDay || d.amount < lowestSpendDay.amount)) {
        lowestSpendDay = d;
      }
    }

    const dailyHeatmap = [];
    for (let day = 1; day <= daysInMonth; day += 1) {
      const found = dayMap.get(day);
      dailyHeatmap.push({
        day,
        amount: found?.amount || 0,
        txCount: found?.txCount || 0,
        note: found ? found.topNote || found.topCategory : 'No expenses',
        isSpike: Boolean(peakDay && peakDay.amount > 0 && day === peakDay._id),
        isLowest: Boolean(lowestSpendDay && day === lowestSpendDay._id),
        isToday: false,
      });
    }

    const avgDailyBurn = Math.round(totalExpenses / daysInMonth);
    const prevAvgDaily = Math.round(prevExpenses / 30);
    const avgDailyDeltaPct =
      prevAvgDaily > 0
        ? Number((((avgDailyBurn - prevAvgDaily) / prevAvgDaily) * 100).toFixed(1))
        : 0;

    const kpis = {
      avgDailyBurn,
      avgDailyDeltaPct,
      dailyTarget: Math.max(1000, Math.round(avgDailyBurn * 1.1)),
      peakDayAmount: peakDay?.amount || 0,
      peakDayDate: peakDay
        ? `${formatMonthLabelShort(month).split(' ')[0]} ${String(peakDay._id).padStart(2, '0')}, ${year}`
        : '—',
      peakDayLabel: peakDay?.topCategory || 'No spend spike',
      peakSharePct:
        totalExpenses > 0 && peakDay
          ? Number(((peakDay.amount / totalExpenses) * 100).toFixed(1))
          : 0,
      lowestDayAmount: lowestSpendDay?.amount || 0,
      lowestDayDate: lowestSpendDay
        ? `${formatMonthLabelShort(month).split(' ')[0]} ${String(lowestSpendDay._id).padStart(2, '0')}, ${year}`
        : '—',
      lowestDayLabel: lowestSpendDay?.topCategory || 'Zero spend',
      totalMonthExpenses: totalExpenses,
      activeSpendDays: dailyExpenseAgg.length,
    };

    return res.status(200).json({
      success: true,
      data: {
        month,
        range,
        hasData: monthTxCount > 0 || trendSeries.some((t) => t.income > 0 || t.expenses > 0),
        kpis,
        trendSeries,
        leadingEmptyDays,
        dailyHeatmap,
      },
      message: 'Analytics trends retrieved',
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAnalyticsCategories(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const month = req.query.month || getCurrentMonthKeyUTC();
    const prevMonth = shiftMonthKey(month, -1);
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const { start: monthStart, end: monthEnd } = getMonthRangeUTC(month);
    const { start: prevStart, end: prevEnd } = getMonthRangeUTC(prevMonth);

    const [currentCats, prevCats, budgets, topExpenseDocs] = await Promise.all([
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
            count: { $sum: 1 },
          },
        },
        { $sort: { amount: -1 } },
      ]),
      Transaction.aggregate([
        {
          $match: {
            user: userId,
            type: 'expense',
            date: { $gte: prevStart, $lt: prevEnd },
          },
        },
        {
          $group: {
            _id: '$category',
            amount: { $sum: '$amount' },
          },
        },
      ]),
      Budget.find({ user: userId, month }).lean(),
      Transaction.find({
        user: userId,
        type: 'expense',
        date: { $gte: monthStart, $lt: monthEnd },
      })
        .sort({ amount: -1, date: -1 })
        .limit(5)
        .lean(),
    ]);

    const totalExpenses = currentCats.reduce((sum, c) => sum + c.amount, 0);
    const budgetMap = new Map(budgets.map((b) => [b.category, b.limit]));
    const prevMap = new Map(prevCats.map((c) => [c._id, c.amount]));

    const categoryRanking = currentCats.map((row, idx) => {
      const limit = budgetMap.get(row._id);
      const capBreached = Boolean(limit && row.amount >= limit);
      return {
        category: row._id,
        label: row._id,
        amount: row.amount,
        pct: totalExpenses > 0 ? Number(((row.amount / totalExpenses) * 100).toFixed(1)) : 0,
        capBreached,
        barClass: capBreached ? 'bg-tertiary-container' : BAR_CLASSES[idx % BAR_CLASSES.length],
      };
    });

    const allMomCats = new Set([
      ...currentCats.map((c) => c._id),
      ...prevCats.map((c) => c._id),
    ]);
    const currentMap = new Map(currentCats.map((c) => [c._id, c.amount]));

    const momComparison = Array.from(allMomCats)
      .map((cat) => {
        const cur = currentMap.get(cat) || 0;
        const prev = prevMap.get(cat) || 0;
        const diff = cur - prev;
        const deltaPct =
          prev > 0
            ? Number((((cur - prev) / prev) * 100).toFixed(1))
            : cur > 0
            ? 100
            : 0;
        const tone = deltaPct > 2 ? 'rose' : deltaPct < -2 ? 'emerald' : 'neutral';
        const note =
          diff > 0
            ? `Up ₹${Math.abs(diff).toLocaleString('en-IN')} vs previous month`
            : diff < 0
            ? `Saved ₹${Math.abs(diff).toLocaleString('en-IN')} vs previous month`
            : 'Unchanged vs previous month';
        return {
          category: cat,
          current: cur,
          previous: prev,
          deltaPct,
          tone,
          note,
        };
      })
      .sort((a, b) => Math.abs(b.deltaPct) - Math.abs(a.deltaPct))
      .slice(0, 5);

    const topExpenses = topExpenseDocs.map((doc) => ({
      _id: doc._id,
      title: doc.note || doc.category,
      meta: new Date(doc.date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      category: doc.category,
      channel: doc.paymentMethod || 'UPI',
      amount: doc.amount,
      sharePct:
        totalExpenses > 0 ? Number(((doc.amount / totalExpenses) * 100).toFixed(1)) : 0,
    }));

    return res.status(200).json({
      success: true,
      data: {
        month,
        hasData: currentCats.length > 0,
        totalExpenses,
        categoryRanking,
        momComparison,
        topExpenses,
      },
      message: 'Analytics category breakdown retrieved',
    });
  } catch (err) {
    return next(err);
  }
}
