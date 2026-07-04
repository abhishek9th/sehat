/**
 * validateRequest.js
 *
 * Input validation middleware for the /chat endpoint.
 * Rejects missing, null, non-string, or empty messages with HTTP 400.
 */

'use strict';

const { buildErrorResponse } = require('../utils/responseFormatter');

// Guard against abusive payloads; keeps prompts within a sane size.
const MAX_MESSAGE_LENGTH = 2000;

/**
 * Validate the body of a chat request.
 * Requires: body.message must be a non-empty string within the length limit.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function validateChatRequest(req, res, next) {
  const body = req.body || {};
  const { message } = body;

  // Reject missing or null message.
  if (message === undefined || message === null) {
    return res
      .status(400)
      .json(buildErrorResponse('The "message" field is required.', 400));
  }

  // Reject non-string message.
  if (typeof message !== 'string') {
    return res
      .status(400)
      .json(buildErrorResponse('The "message" field must be a string.', 400));
  }

  // Reject empty / whitespace-only message.
  if (message.trim().length === 0) {
    return res
      .status(400)
      .json(buildErrorResponse('The "message" field cannot be empty.', 400));
  }

  // Reject overly long message.
  if (message.trim().length > MAX_MESSAGE_LENGTH) {
    return res
      .status(400)
      .json(
        buildErrorResponse(
          `The "message" field cannot exceed ${MAX_MESSAGE_LENGTH} characters.`,
          400
        )
      );
  }

  return next();
}

module.exports = {
  validateChatRequest,
  MAX_MESSAGE_LENGTH,
};
