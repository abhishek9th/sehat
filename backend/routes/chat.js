/**
 * chat.js (routes)
 *
 * Defines the application routes and wires them to controllers and middleware.
 */

'use strict';

const express = require('express');
const { getStatus, postChat } = require('../controllers/chatController');
const { validateChatRequest } = require('../middleware/validateRequest');

const router = express.Router();

/**
 * GET /
 * Simple status/health check.
 */
router.get('/', getStatus);

/**
 * POST /chat
 * Main awareness endpoint. Validates input, then delegates to the controller.
 */
router.post('/chat', validateChatRequest, postChat);

module.exports = router;
