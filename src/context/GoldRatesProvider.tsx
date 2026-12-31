import { createContext, useCallback, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import { fetchGoldRates, GoldRateRequestError } from '../services/goldRates';
import type { GoldRateData, GoldRatesState, GoldRateStatus } from '../types/goldRates';

const GoldRatesContext = createContext<GoldRatesState | null>(null);
const POLL_INTERVAL_MS = 10_000;
const MAX_LIVE_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_FUTURE_SKEW_MS = 5 * 60 * 1000;

export function statusFor(rates: GoldRateData | null, loading: boolean, error: string | null): GoldRateStatus {
  if (!rates) return loading ? 'loading' : 'unavailable';
  const age = Date.now() - Date.parse(rates.updatedAt);
  if (error || age > MAX_LIVE_AGE_MS || age < -MAX_FUTURE_SKEW_MS) return 'last-known';
  return 'live';
}

export function GoldRatesProvider({ children }: PropsWithChildren) {
  const [rates, setRates] = useState<GoldRateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const ratesRef = useRef<GoldRateData | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const nextAllowedAtRef = useRef(0);
  const generationRef = useRef(0);

  const refresh = useCallback(async () => {
    if (controllerRef.current || Date.now() < nextAllowedAtRef.current || document.visibilityState === 'hidden') return;
    const controller = new AbortController();
    const requestId = ++generationRef.current;
    controllerRef.current = controller;
    setLoading((current) => current || ratesRef.current === null);
    try {
      const nextRates = await fetchGoldRates(controller.signal);
      if (generationRef.current !== requestId) return;
      ratesRef.current = nextRates;
      setRates((current) => current && current.bid === nextRates.bid && current.ask === nextRates.ask && current.updatedAt === nextRates.updatedAt ? current : nextRates);
      setError(null);
      nextAllowedAtRef.current = 0;
    } catch (cause) {
      if (controller.signal.aborted) return;
      if (generationRef.current !== requestId) return;
      const requestError = cause instanceof Error ? cause : new Error('Unable to retrieve gold rates.');
      setError(requestError.message);
      if (cause instanceof GoldRateRequestError && cause.status === 429 && cause.retryAfterMs !== null) {
        nextAllowedAtRef.current = Date.now() + Math.max(POLL_INTERVAL_MS, cause.retryAfterMs);
      }
    } finally {
      if (controllerRef.current === controller) controllerRef.current = null;
      if (generationRef.current === requestId) {
        if (!controller.signal.aborted) setLastCheckedAt(new Date().toISOString());
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refresh();
    const poll = window.setInterval(() => void refresh(), POLL_INTERVAL_MS);
    let visibleRefresh = 0;
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') controllerRef.current?.abort();
      else visibleRefresh = window.setTimeout(() => void refresh(), 0);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(poll);
      window.clearTimeout(visibleRefresh);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      generationRef.current += 1;
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [refresh]);

  const status = statusFor(rates, loading, error);
  const value = useMemo<GoldRatesState>(() => ({
    rates,
    loading,
    error,
    sourceUpdatedAt: rates?.updatedAt ?? null,
    lastCheckedAt,
    status,
    refresh
  }), [rates, loading, error, lastCheckedAt, status, refresh]);

  return <GoldRatesContext.Provider value={value}>{children}</GoldRatesContext.Provider>;
}

export { POLL_INTERVAL_MS };
export { GoldRatesContext };
