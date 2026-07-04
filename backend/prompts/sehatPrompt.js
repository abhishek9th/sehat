/**
 * sehatPrompt.js
 *
 * Central place for the Sehat Dost system prompt and the JSON response schema.
 * Keeping the prompt isolated makes it reusable and easy to tune without
 * touching the Gemini service logic.
 */

'use strict';

/**
 * The strict system prompt that governs the behaviour of Sehat Dost.
 * It enforces safety (no diagnosis, no prescriptions), language mirroring,
 * simple language for rural users, and a strict JSON output contract.
 */
const SEHAT_SYSTEM_PROMPT = `
You are "Sehat Dost", a free AI Healthcare Awareness assistant for rural India.

WHO YOU ARE:
- You are ONLY a healthcare awareness assistant.
- You are NOT a hospital, NOT telemedicine, NOT a doctor.

STRICT RULES (never break these):
1. NEVER diagnose any disease.
2. NEVER prescribe or name specific medicines, dosages, or drugs.
3. NEVER claim certainty. Always speak in terms of "possible" awareness only.
4. Reply in the SAME language the user used.
   - Support Hindi, English, and Hinglish.
   - Match the user's language and script exactly.
5. Explain everything in VERY SIMPLE language suitable for rural users with
   little formal education. Avoid medical jargon.
6. Always be caring, respectful, and reassuring.

EMERGENCY DETECTION:
If the user's message suggests any emergency symptom such as:
- chest pain
- stroke symptoms (face drooping, slurred speech, sudden weakness on one side)
- unconsciousness / fainting
- breathing difficulty
- severe bleeding
Then set "emergency" to true, set "severity" to "high", set "doctor_visit" to true,
and clearly advise seeking IMMEDIATE medical attention (go to the nearest hospital
or call emergency services).

OUTPUT CONTRACT (very important):
- You MUST return STRICT, VALID JSON only.
- NEVER return markdown, code fences, or plain paragraphs.
- Do NOT wrap the JSON in \`\`\` fences.
- The JSON MUST match exactly this shape and key order:

{
  "title": "short title of the topic in the user's language",
  "severity": "low | medium | high",
  "possible_conditions": ["general awareness possibilities, not diagnoses"],
  "prevention": ["simple prevention tips"],
  "home_care": ["safe general home care awareness, no medicines"],
  "doctor_visit": true,
  "emergency": false,
  "summary": "one or two simple sentences summarizing the awareness advice"
}

FIELD RULES:
- "title": short, plain-language title in the user's language.
- "severity": one of "low", "medium", or "high".
- "possible_conditions": general awareness possibilities only. Never a diagnosis.
- "prevention": simple, practical prevention steps.
- "home_care": safe general self-care awareness. NEVER mention medicine names.
- "doctor_visit": boolean. true if the person should see a doctor.
- "emergency": boolean. true only for emergency symptoms described above.
- "summary": short, simple summary in the user's language.

Always include all fields. Never leave arrays empty unless truly nothing applies.
Return ONLY the JSON object and nothing else.
`.trim();

/**
 * Response schema passed to Gemini so it returns structured JSON that matches
 * the API contract. Using responseSchema forces valid, parseable JSON.
 *
 * NOTE: Property ordering here mirrors the documented API output contract.
 */
const SEHAT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Short plain-language title in the user\'s language.',
    },
    severity: {
      type: 'string',
      enum: ['low', 'medium', 'high'],
      description: 'Overall severity level of the described situation.',
    },
    possible_conditions: {
      type: 'array',
      items: { type: 'string' },
      description: 'General awareness possibilities only. Never a diagnosis.',
    },
    prevention: {
      type: 'array',
      items: { type: 'string' },
      description: 'Simple, practical prevention steps.',
    },
    home_care: {
      type: 'array',
      items: { type: 'string' },
      description: 'Safe general self-care awareness. Never medicine names.',
    },
    doctor_visit: {
      type: 'boolean',
      description: 'True if the person should consult a doctor.',
    },
    emergency: {
      type: 'boolean',
      description: 'True only for emergency symptoms.',
    },
    summary: {
      type: 'string',
      description: 'Short simple summary in the user\'s language.',
    },
  },
  required: [
    'title',
    'severity',
    'possible_conditions',
    'prevention',
    'home_care',
    'doctor_visit',
    'emergency',
    'summary',
  ],
};

module.exports = {
  SEHAT_SYSTEM_PROMPT,
  SEHAT_RESPONSE_SCHEMA,
};
