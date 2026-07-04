/**
 * errorHandler.js
 *
 * Centralized error handling middleware plus a 404 not-found handler.
 * Guarantees every error response is consistent JSON with a proper status code.
 */

'use strict';

const { buildErrorResponse } = require('../utils/responseFormatter');

/**
 * 404 handler for unmatched routes.
 * Must be registered AFTER all real routes.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function notFoundHandler(req, res) {
  res
    .status(404)
    .json(buildErrorResponse(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

/**
 * Global error handler.
 * Express recognizes this as an error handler because it has four arguments.
 * Must be registered LAST.
 *
 * @param {Error & { statusCode?: number }} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;

  // Log the full error server-side for debugging (never sent to the client).
  console.error(`[ERROR] ${req.method} ${req.originalUrl} -> ${statusCode}:`, err.message);
  if (err.cause) {
    console.error('[ERROR] Cause:', err.cause);
  }

  // Do not leak internal details on 5xx errors.
  const clientMessage =
    statusCode >= 500
      ? 'An internal server error occurred. Please try again later.'
      : err.message;

  res.status(statusCode).json(buildErrorResponse(clientMessage, statusCode));
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
