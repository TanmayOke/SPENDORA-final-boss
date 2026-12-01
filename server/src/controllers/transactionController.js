import mongoose from 'mongoose';
import { Transaction } from '../models/Transaction.js';
import { CATEGORIES } from '../constants/categories.js';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getMonthBounds(monthStr) {
  const [year, month] = monthStr.split('-').map(Number);
  const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
  const end = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
  return { start, end };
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

export async function listTransactions(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const {
      type,
      category,
      paymentMethod,
      search,
      month,
      startDate,
      endDate,
      sort,
      page,
      limit,
    } = req.query;

    const userId = new mongoose.Types.ObjectId(req.user._id);
    const baseMatch = { user: userId };

    if (month && !startDate && !endDate) {
      const { start, end } = getMonthBounds(month);
      baseMatch.date = { $gte: start, $lt: end };
    } else if (startDate || endDate) {
      baseMatch.date = {};
      if (startDate) {
        baseMatch.date.$gte = new Date(`${startDate}T00:00:00.000Z`);
      }
      if (endDate) {
        baseMatch.date.$lte = new Date(`${endDate}T23:59:59.999Z`);
      }
    }

    const filteredMatch = { ...baseMatch };
    if (type && type !== 'all') {
      filteredMatch.type = type;
    }
    if (category && category !== 'all' && CATEGORIES.includes(category)) {
      filteredMatch.category = category;
    }
    if (paymentMethod && paymentMethod !== 'all') {
      filteredMatch.paymentMethod = paymentMethod;
    }
    if (search) {
      const rx = new RegExp(escapeRegex(search), 'i');
      filteredMatch.$or = [{ note: rx }, { category: rx }, { paymentMethod: rx }];
    }

    const sortStage =
      sort === 'oldest'
        ? { date: 1, createdAt: 1 }
        : sort === 'amount'
        ? { amount: -1, date: -1 }
        : { date: -1, createdAt: -1 };

    const skip = (page - 1) * limit;

    const [items, total, filteredAgg, typeCountsAgg] = await Promise.all([
      Transaction.find(filteredMatch).sort(sortStage).skip(skip).limit(limit).lean(),
      Transaction.countDocuments(filteredMatch),
      Transaction.aggregate([
        { $match: filteredMatch },
        {
          $group: {
            _id: '$type',
            totalAmount: { $sum: '$amount' },
          },
        },
      ]),
      Transaction.aggregate([
        { $match: baseMatch },
        {
          $group: {
            _id: '$type',
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    const inflow = filteredAgg.find((r) => r._id === 'income')?.totalAmount || 0;
    const outflow = filteredAgg.find((r) => r._id === 'expense')?.totalAmount || 0;
    const incomeCount = typeCountsAgg.find((r) => r._id === 'income')?.count || 0;
    const expenseCount = typeCountsAgg.find((r) => r._id === 'expense')?.count || 0;

    return res.status(200).json({
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
        totals: {
          inflow,
          outflow,
          net: inflow - outflow,
        },
        counts: {
          all: incomeCount + expenseCount,
          income: incomeCount,
          expense: expenseCount,
        },
      },
      message: 'Transactions retrieved',
    });
  } catch (err) {
    return next(err);
  }
}

export async function createTransaction(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const payload = {
      user: req.user._id,
      type: req.body.type,
      amount: req.body.amount,
      category: req.body.category,
      note: req.body.note,
      date: req.body.date || new Date(),
      paymentMethod: req.body.paymentMethod,
    };

    const created = await Transaction.create(payload);

    return res.status(201).json({
      success: true,
      data: { transaction: created },
      message: 'Transaction created',
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateTransaction(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const updated = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Transaction not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { transaction: updated },
      message: 'Transaction updated',
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteTransaction(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const deleted = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    }).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Transaction not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { id: deleted._id },
      message: 'Transaction deleted',
    });
  } catch (err) {
    return next(err);
  }
}
