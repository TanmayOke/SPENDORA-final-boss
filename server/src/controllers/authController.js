import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  signAuthToken,
} from '../utils/jwt.js';

const BCRYPT_ROUNDS = 12;

function sanitizeUser(userDoc) {
  return {
    _id: userDoc._id,
    name: userDoc.name,
    email: userDoc.email,
    currency: userDoc.currency,
    createdAt: userDoc.createdAt,
  };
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

export async function register(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const { name, email, password, currency } = req.body;
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({
        success: false,
        data: null,
        message: 'An account with this email already exists',
      });
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await User.create({
      name,
      email,
      passwordHash,
      currency: currency || 'INR',
    });

    const token = signAuthToken(user._id);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    return res.status(201).json({
      success: true,
      data: { user: sanitizeUser(user) },
      message: 'Account created successfully',
    });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;

    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Invalid email or password',
      });
    }

    const token = signAuthToken(user._id);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    return res.status(200).json({
      success: true,
      data: { user: sanitizeUser(user) },
      message: 'Signed in successfully',
    });
  } catch (err) {
    return next(err);
  }
}

export function logout(_req, res) {
  const { maxAge: _maxAge, ...clearOpts } = getAuthCookieOptions();
  res.clearCookie(AUTH_COOKIE_NAME, clearOpts);

  return res.status(200).json({
    success: true,
    data: null,
    message: 'Signed out successfully',
  });
}

export function me(req, res) {
  return res.status(200).json({
    success: true,
    data: { user: req.user },
    message: 'Authenticated user retrieved',
  });
}
