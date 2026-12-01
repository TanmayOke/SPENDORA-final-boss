import { User } from '../models/User.js';
import { AUTH_COOKIE_NAME, verifyAuthToken } from '../utils/jwt.js';

/**
 * Verifies the httpOnly JWT cookie and attaches the authenticated user to req.user.
 */
export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Authentication required',
      });
    }

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.userId).lean();
    if (!user) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Session invalid or user no longer exists',
      });
    }

    delete user.passwordHash;
    req.user = user;
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      data: null,
      message: 'Invalid or expired session token',
    });
  }
}
