/**
 * Handle unmatched routes using the standard Spendora response envelope.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    data: null,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Global Express error handler returning the standard { success, data, message } envelope.
 */
export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  if (statusCode >= 500) {
    console.error('[error]', err);
  }

  res.status(statusCode).json({
    success: false,
    data: isProd ? null : err.details || null,
    message: err.message || 'Internal server error',
  });
}
