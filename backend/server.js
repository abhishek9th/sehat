/**
 * server.js
 *
 * Application entry point for the Sehat Dost backend.
 * Bootstraps environment, security middleware, routes, and error handling.
 *
 * The app is fully stateless — no database, no sessions. It can run without
 * modification on Render, Railway, or a plain VPS.
 */

'use strict';

// Load environment variables from .env as early as possible.
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
if (!geminiApiKey) {
  console.error(
    '[FATAL] GEMINI_API_KEY is missing.\n' +
      'Create backend/.env (copy from backend/.env.example) and restart the server.'
  );
  process.exit(1);
}

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const routes = require('./routes/chat');
const { apiRateLimiter } = require('./middleware/rateLimiter');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Trust the platform proxy (Render/Railway/VPS behind a load balancer) so the
// rate limiter and logging see the real client IP.
app.set('trust proxy', 1);

/* --------------------------------------------------------------------------
 * Security & core middleware
 * ------------------------------------------------------------------------ */

// Secure HTTP headers.
app.use(helmet());

// CORS — configurable via CORS_ORIGIN (comma-separated) or "*" for all.
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin:
      corsOrigin === '*'
        ? '*'
        : corsOrigin.split(',').map((o) => o.trim()).filter(Boolean),
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);

// Request logging.
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Parse JSON bodies with a sane size limit.
app.use(express.json({ limit: '10kb' }));

// Apply rate limiting to all routes.
app.use(apiRateLimiter);

/* --------------------------------------------------------------------------
 * Routes
 * ------------------------------------------------------------------------ */

app.use('/', routes);

/* --------------------------------------------------------------------------
 * Error handling (must be last)
 * ------------------------------------------------------------------------ */

app.use(notFoundHandler);
app.use(errorHandler);

/* --------------------------------------------------------------------------
 * Start server
 * ------------------------------------------------------------------------ */

const server = app.listen(PORT, () => {
  console.log(`Sehat Dost backend is online at http://localhost:${PORT}`);
});

// Graceful shutdown on termination signals (clean container restarts).
function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  server.close(() => {
    console.log('Server closed. Bye.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// Surface unexpected failures instead of dying silently.
process.on('unhandledRejection', (reason) => {
  console.error('[FATAL] Unhandled Promise Rejection:', reason);
});

module.exports = app;
