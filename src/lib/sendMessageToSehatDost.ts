import type { SehatDostApiResponse, SehatDostResponseData } from '../types/sehatDost';
import type { Language } from '../i18n/translations';

export class SehatDostApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SehatDostApiError';
  }
}

function getChatApiUrl(): string {
  const fromEnv = import.meta.env.VITE_CHAT_API_URL?.trim();
  if (fromEnv) return fromEnv;
  if (import.meta.env.DEV) return '/api/chat';
  return 'http://localhost:5000/chat';
}

const CHAT_API_URL = getChatApiUrl();

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
    .filter((item) => item.length > 0);
}

function toBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }
  return fallback;
}

function normalizeOutput(raw: unknown): SehatDostResponseData | null {
  if (!raw || typeof raw !== 'object') return null;

  const data = raw as Record<string, unknown>;
  const emergency = toBoolean(data.emergency, false);

  return {
    title: typeof data.title === 'string' ? data.title.trim() : '',
    severity: emergency
      ? 'high'
      : typeof data.severity === 'string'
        ? data.severity.trim().toLowerCase()
        : 'low',
    possible_conditions: toStringArray(data.possible_conditions),
    prevention: toStringArray(data.prevention),
    home_care: toStringArray(data.home_care),
    doctor_visit: emergency ? true : toBoolean(data.doctor_visit, true),
    emergency,
    summary: typeof data.summary === 'string' ? data.summary.trim() : '',
  };
}

/**
 * POST { message, language? } to the Sehat Dost backend.
 * Dev default: /api/chat (proxied to localhost:5000 by Vite).
 */
export async function sendMessageToSehatDost(
  message: string,
  language: Language = 'en'
): Promise<SehatDostApiResponse> {
  try {
    const response = await fetch(CHAT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, language }),
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage =
        data &&
        typeof data === 'object' &&
        'error' in data &&
        typeof (data as { error?: { message?: string } }).error?.message === 'string'
          ? (data as { error: { message: string } }).error.message
          : 'Unable to connect to Sehat Dost. Please try again.';

      throw new SehatDostApiError(errorMessage);
    }

    const output =
      data &&
      typeof data === 'object' &&
      'output' in data
        ? normalizeOutput((data as { output: unknown }).output)
        : null;

    if (!output) {
      throw new SehatDostApiError('Unable to connect to Sehat Dost. Please try again.');
    }

    return {
      assistant: 'Sehat Dost',
      response: output,
    };
  } catch (error) {
    if (error instanceof SehatDostApiError) {
      throw error;
    }

    throw new SehatDostApiError('Unable to connect to Sehat Dost. Please try again.');
  }
}

export { CHAT_API_URL };
