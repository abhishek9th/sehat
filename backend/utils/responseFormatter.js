/**
 * responseFormatter.js
 *
 * Reusable helpers that normalize the AI output into the strict API contract
 * and provide consistent success/error response shapes.
 *
 * The public /chat contract is:
 * {
 *   "output": {
 *     "title": "",
 *     "severity": "",
 *     "possible_conditions": [],
 *     "prevention": [],
 *     "home_care": [],
 *     "doctor_visit": true,
 *     "emergency": false,
 *     "summary": ""
 *   }
 * }
 */

'use strict';

/**
 * Coerce a value into a clean array of strings.
 * Guards against Gemini occasionally returning a string instead of an array.
 *
 * @param {*} value - The raw value.
 * @returns {string[]} A safe array of trimmed strings.
 */
function toStringArray(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
      .filter((item) => item.length > 0);
  }

  if (typeof value === 'string' && value.trim().length > 0) {
    return [value.trim()];
  }

  return [];
}

/**
 * Coerce a value into a boolean.
 * Accepts real booleans as well as common string representations.
 *
 * @param {*} value - The raw value.
 * @param {boolean} [fallback=false] - Default when value is missing/invalid.
 * @returns {boolean}
 */
function toBoolean(value, fallback = false) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }

  return fallback;
}

/**
 * Coerce a severity value into one of the allowed levels.
 *
 * @param {*} value - The raw value.
 * @returns {'low'|'medium'|'high'}
 */
function toSeverity(value) {
  const allowed = ['low', 'medium', 'high'];
  if (typeof value === 'string' && allowed.includes(value.trim().toLowerCase())) {
    return value.trim().toLowerCase();
  }
  return 'low';
}

/**
 * Normalize the raw parsed model object into the strict output contract.
 * Guarantees every field exists with the correct type so the frontend never
 * has to defend against missing keys.
 *
 * @param {Object} raw - The parsed JSON object returned by Gemini.
 * @returns {Object} A normalized "output" object.
 */
function formatChatOutput(raw = {}) {
  const emergency = toBoolean(raw.emergency, false);

  return {
    title: typeof raw.title === 'string' ? raw.title.trim() : '',
    // Emergencies are always high severity, regardless of the model's guess.
    severity: emergency ? 'high' : toSeverity(raw.severity),
    possible_conditions: toStringArray(raw.possible_conditions),
    prevention: toStringArray(raw.prevention),
    home_care: toStringArray(raw.home_care),
    // Emergencies always require a doctor visit.
    doctor_visit: emergency ? true : toBoolean(raw.doctor_visit, true),
    emergency,
    summary: typeof raw.summary === 'string' ? raw.summary.trim() : '',
  };
}

/**
 * Build the final success envelope for the /chat endpoint.
 *
 * @param {Object} raw - The parsed JSON object returned by Gemini.
 * @returns {{ output: Object }}
 */
function buildChatResponse(raw) {
  return { output: formatChatOutput(raw) };
}

/**
 * Build a consistent error envelope.
 *
 * @param {string} message - Human-readable error message.
 * @param {number} statusCode - HTTP status code.
 * @returns {{ error: { message: string, status: number } }}
 */
function buildErrorResponse(message, statusCode) {
  return {
    error: {
      message,
      status: statusCode,
    },
  };
}

module.exports = {
  toStringArray,
  toBoolean,
  toSeverity,
  formatChatOutput,
  buildChatResponse,
  buildErrorResponse,
};
