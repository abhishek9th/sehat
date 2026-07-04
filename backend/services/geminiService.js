/**
 * geminiService.js
 *
 * Thin, reusable wrapper around the official Google GenAI JavaScript SDK
 * (@google/genai). Responsible for:
 *   - Lazily initializing the Gemini client (singleton).
 *   - Sending the user message with the Sehat Dost system prompt.
 *   - Forcing a strict JSON response via responseSchema.
 *   - Parsing and returning a plain JavaScript object.
 *
 * This module is intentionally free of Express concerns so it can be reused
 * anywhere (workers, tests, CLI, etc.).
 */

'use strict';

const { GoogleGenAI } = require('@google/genai');
const {
  SEHAT_SYSTEM_PROMPT,
  SEHAT_RESPONSE_SCHEMA,
} = require('../prompts/sehatPrompt');

// Gemini 2.5 Flash - fast and cost-effective, ideal for awareness responses.
const MODEL_NAME = 'gemini-2.5-flash';

// Singleton client instance (created once, reused across requests).
let genAIClient = null;

/**
 * Lazily create and cache the GoogleGenAI client.
 * Throws a clear error if the API key is missing so misconfiguration is
 * caught early and surfaced by the global error handler.
 *
 * @returns {GoogleGenAI} The initialized client.
 */
function getClient() {
  if (genAIClient) {
    return genAIClient;
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim().length === 0) {
    const error = new Error(
      'Server misconfiguration: GEMINI_API_KEY is not set in the environment.'
    );
    error.statusCode = 500;
    throw error;
  }

  genAIClient = new GoogleGenAI({ apiKey });
  return genAIClient;
}

/**
 * Safely parse a JSON string returned by the model.
 * Strips accidental markdown code fences before parsing as a defensive measure.
 *
 * @param {string} text - Raw text from the model.
 * @returns {Object} The parsed object.
 * @throws {Error} If the text cannot be parsed as JSON.
 */
function safeJsonParse(text) {
  if (typeof text !== 'string' || text.trim().length === 0) {
    const error = new Error('The AI service returned an empty response.');
    error.statusCode = 502;
    throw error;
  }

  // Defensive cleanup in case the model wraps JSON in code fences.
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (parseError) {
    const error = new Error('The AI service returned malformed JSON.');
    error.statusCode = 502;
    error.cause = parseError;
    throw error;
  }
}

/**
 * Generate a healthcare awareness response for a user's message.
 *
 * @param {string} message - The user's message (already validated).
 * @param {string} [language='en'] - Preferred UI language ('en' or 'hi').
 * @returns {Promise<Object>} The parsed awareness object from Gemini.
 * @throws {Error} With a statusCode property when the upstream call fails.
 */
async function generateHealthResponse(message, language = 'en') {
  const client = getClient();
  const preferredLanguage = language === 'hi' ? 'hi' : 'en';

  const languageInstruction =
    preferredLanguage === 'hi'
      ? '\n\nUI LANGUAGE: The user interface is set to Hindi. Respond entirely in Hindi (Devanagari script) in all JSON string fields, regardless of the language used in the user message.'
      : '\n\nUI LANGUAGE: The user interface is set to English. Respond entirely in English in all JSON string fields, regardless of the language used in the user message.';

  const config = {
    systemInstruction: SEHAT_SYSTEM_PROMPT + languageInstruction,
    responseMimeType: 'application/json',
    responseSchema: SEHAT_RESPONSE_SCHEMA,
    temperature: 0.4,
    maxOutputTokens: 1024,
  };

  let lastError = null;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await client.models.generateContent({
        model: MODEL_NAME,
        contents: message,
        config,
      });

      const rawText = response.text;
      return safeJsonParse(rawText);
    } catch (err) {
      lastError = err;

      const isRetryable =
        err.statusCode === 502 ||
        (typeof err.message === 'string' && err.message.includes('malformed JSON'));

      if (attempt < 2 && isRetryable) {
        continue;
      }

      if (!err.statusCode) {
        err.statusCode = 502;
        err.message = `Failed to get a response from the AI service: ${err.message}`;
      }
      throw err;
    }
  }

  throw lastError;
}

module.exports = {
  generateHealthResponse,
  // Exported for testing/mocking purposes.
  safeJsonParse,
  MODEL_NAME,
};
