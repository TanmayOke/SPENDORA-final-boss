import mongoose from 'mongoose';
import { Budget } from '../models/Budget.js';
import {
  computeMonthlyBudgets,
  getCurrentMonthKeyUTC,
} from '../utils/budgetMetrics.js';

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

export async function listBudgets(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const month = req.query.month || getCurrentMonthKeyUTC();
    const result = await computeMonthlyBudgets(req.user._id, month);

    return res.status(200).json({
      success: true,
      data: result,
      message: 'Budgets retrieved',
    });
  } catch (err) {
    return next(err);
  }
}

export async function createBudget(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const { category, month, limit } = req.body;

    const existing = await Budget.findOne({
      user: req.user._id,
      category,
      month,
    }).lean();

    if (existing) {
      return res.status(409).json({
        success: false,
        data: null,
        message: `A budget for ${category} in ${month} already exists`,
      });
    }

    await Budget.create({
      user: req.user._id,
      category,
      month,
      limit,
    });

    const summary = await computeMonthlyBudgets(req.user._id, month);
    const created = summary.items.find((b) => b.category === category);

    return res.status(201).json({
      success: true,
      data: { budget: created },
      message: 'Budget created',
    });
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(409).json({
        success: false,
        data: null,
        message: 'A budget for this category and month already exists',
      });
    }
    return next(err);
  }
}

export async function updateBudget(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const updated = await Budget.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { limit: req.body.limit } },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Budget not found',
      });
    }

    const summary = await computeMonthlyBudgets(req.user._id, updated.month);
    const enriched = summary.items.find((b) => String(b._id) === String(updated._id));

    return res.status(200).json({
      success: true,
      data: { budget: enriched || updated },
      message: 'Budget updated',
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteBudget(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const deleted = await Budget.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    }).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Budget not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { id: deleted._id },
      message: 'Budget deleted',
    });
  } catch (err) {
    return next(err);
  }
}
