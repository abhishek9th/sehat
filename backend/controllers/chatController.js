/**
 * chatController.js
 *
 * Request handlers for the chat routes. Controllers stay thin: they orchestrate
 * the service call and formatting, and delegate errors to the global handler.
 */

'use strict';

const { generateHealthResponse } = require('../services/geminiService');
const { buildChatResponse } = require('../utils/responseFormatter');

/**
 * Health/status handler for GET /.
 * Confirms the service is online.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function getStatus(req, res) {
  res.status(200).json({
    status: 'online',
    project: 'Sehat Dost',
  });
}

/**
 * Chat handler for POST /chat.
 * Validation has already run in middleware, so `req.body.message` is guaranteed
 * to be a non-empty string here.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function postChat(req, res, next) {
  try {
    const { message, language } = req.body;

    const rawOutput = await generateHealthResponse(message.trim(), language);
    const payload = buildChatResponse(rawOutput);

    res.status(200).json(payload);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStatus,
  postChat,
};
