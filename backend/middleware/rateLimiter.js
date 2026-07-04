/**
 * rateLimiter.js
 *
 * Express rate limiter to protect the API (and the Gemini quota) from abuse.
 * Stateless and in-memory, which is fine for single-instance deployments on
 * Render, Railway, or a VPS. For multi-instance scaling, back it with a shared
 * store (e.g. Redis) — the limiter interface stays the same.
 */

'use strict';

const rateLimit = require('express-rate-limit');
const { buildErrorResponse } = require('../utils/responseFormatter');

// Window and limits are configurable via env, with sensible defaults.
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000; // 15 min
const MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX) || 60; // per window per IP

/**
 * Global API rate limiter.
 */
const apiRateLimiter = rateLimit({
  windowMs: WINDOW_MS,
  max: MAX_REQUESTS,
  standardHeaders: true, // Return RateLimit-* headers.
  legacyHeaders: false, // Disable deprecated X-RateLimit-* headers.
  message: buildErrorResponse(
    'Too many requests. Please slow down and try again shortly.',
    429
  ),
  handler: (req, res, next, options) => {
    res.status(options.statusCode).json(options.message);
  },
});

module.exports = {
  apiRateLimiter,
  WINDOW_MS,
  MAX_REQUESTS,
};
