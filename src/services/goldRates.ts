import type { GoldRateData, GoldRateRow } from '../types/goldRates';

const env = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env;
const REQUEST_TIMEOUT_MS = 15_000;
// The supplied source specification identifies kt24_bid_base and kt24_ask_base as LKR per pawn (8g).
export const GOLD_RATE_UNIT = 'LKR_PER_PAWN_8G' as const;

export class GoldRateRequestError extends Error {
  constructor(message: string, readonly status: number | null = null, readonly retryAfterMs: number | null = null) {
    super(message);
    this.name = 'GoldRateRequestError';
  }
}

function parsePositiveNumber(value: unknown): number | null {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (typeof value === 'string' && value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function isGoldRateRow(value: unknown): value is GoldRateRow {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  const bid = parsePositiveNumber(row.kt24_bid_base);
  const ask = parsePositiveNumber(row.kt24_ask_base);
  return bid !== null && ask !== null && ask >= bid && typeof row.updated_at === 'string' && Number.isFinite(Date.parse(row.updated_at));
}

export function parseGoldRateResponse(payload: unknown): GoldRateData {
  if (!Array.isArray(payload) || payload.length === 0) throw new Error('No valid gold rate record was returned.');
  const row = payload.find(isGoldRateRow);
  if (!row) throw new Error('The gold rate response did not contain a valid record.');
  const bid = parsePositiveNumber(row.kt24_bid_base);
  const ask = parsePositiveNumber(row.kt24_ask_base);
  if (bid === null || ask === null) throw new Error('The gold rate response did not contain valid prices.');
  return { bid, ask, updatedAt: new Date(row.updated_at).toISOString() };
}

export async function fetchGoldRates(signal?: AbortSignal): Promise<GoldRateData> {
  const url = env.VITE_GOLD_RATES_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Gold rate service is not configured.');

  const controller = new AbortController();
  const abortFromCaller = () => controller.abort(signal?.reason);
  if (signal?.aborted) abortFromCaller();
  else signal?.addEventListener('abort', abortFromCaller, { once: true });
  const timeout = window.setTimeout(() => controller.abort(new DOMException('Gold rate request timed out.', 'TimeoutError')), REQUEST_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = { apikey: key };
    if (!key.startsWith('sb_publishable_')) headers.Authorization = `Bearer ${key}`;
    const response = await fetch(url, { method: 'GET', headers, cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new GoldRateRequestError(`Gold rate service returned HTTP ${response.status}.`, response.status, retryAfterMs(response.headers.get('Retry-After')));
    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      throw new Error('Gold rate service returned invalid JSON.');
    }
    return parseGoldRateResponse(payload);
  } catch (error) {
    if (controller.signal.aborted && controller.signal.reason instanceof DOMException && controller.signal.reason.name === 'TimeoutError') {
      throw new Error('Gold rate request timed out.');
    }
    throw error instanceof Error ? error : new Error('Unable to retrieve gold rates.');
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', abortFromCaller);
  }
}

export function retryAfterMs(value: string | null): number | null {
  if (!value) return null;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
  const date = Date.parse(value);
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null;
}

export { REQUEST_TIMEOUT_MS };
