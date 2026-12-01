import mongoose from 'mongoose';
import { Goal } from '../models/Goal.js';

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

export async function listGoals(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const goals = await Goal.find({ user: req.user._id })
      .sort({ deadline: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      data: { items: goals },
      message: 'Goals retrieved',
    });
  } catch (err) {
    return next(err);
  }
}

export async function createGoal(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const goal = await Goal.create({
      user: req.user._id,
      title: req.body.title,
      targetAmount: req.body.targetAmount,
      savedAmount: req.body.savedAmount,
      deadline: req.body.deadline,
    });

    return res.status(201).json({
      success: true,
      data: { goal },
      message: 'Goal created',
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateGoal(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const updated = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Goal not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { goal: updated },
      message: 'Goal updated',
    });
  } catch (err) {
    return next(err);
  }
}

export async function contributeGoal(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const updated = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $inc: { savedAmount: req.body.amount } },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Goal not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { goal: updated },
      message: 'Contribution added to goal',
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteGoal(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const deleted = await Goal.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    }).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Goal not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: { id: deleted._id },
      message: 'Goal deleted',
    });
  } catch (err) {
    return next(err);
  }
}
