import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

process.env.VITE_GOLD_RATES_URL ||= 'https://rates.example.invalid/rest/v1/gold_rates';
process.env.VITE_SUPABASE_ANON_KEY ||= 'test-public-anon-key';
globalThis.window = { setTimeout, clearTimeout };

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const ratesService = await server.ssrLoadModule('/src/services/goldRates.ts');
  const calculations = await server.ssrLoadModule('/src/utils/goldCalculations.ts');
  const provider = await server.ssrLoadModule('/src/context/GoldRatesProvider.tsx');
  const { Site } = await server.ssrLoadModule('/src/main.tsx');
  const { parseGoldRateResponse, fetchGoldRates, retryAfterMs, REQUEST_TIMEOUT_MS } = ratesService;
  const { getKaratRate, estimateGoldValue } = calculations;
  const { statusFor, POLL_INTERVAL_MS } = provider;
  const sample = [{ kt24_bid_base: 240000, kt24_ask_base: 250000, updated_at: '2026-12-29T10:30:00Z' }];

  assert.deepEqual(parseGoldRateResponse(sample), { bid: 240000, ask: 250000, updatedAt: '2026-12-29T10:30:00.000Z' });
  assert.equal(parseGoldRateResponse([{ ...sample[0], kt24_bid_base: '240000', kt24_ask_base: '250000' }]).bid, 240000);
  for (const invalid of [[], {}, [{ ...sample[0], kt24_bid_base: 0 }], [{ ...sample[0], kt24_ask_base: 230000 }], [{ ...sample[0], updated_at: 'invalid' }]]) {
    assert.throws(() => parseGoldRateResponse(invalid));
  }

  assert.equal(getKaratRate(240000, '24KT'), 240000);
  assert.equal(getKaratRate(240000, '22KT'), 219840);
  assert.equal(getKaratRate(240000, '21KT'), 210000);
  assert.equal(getKaratRate(240000, '18KT'), 180000);
  assert.equal(estimateGoldValue(240000, '24KT', 2), 60000);
  assert.equal(estimateGoldValue(240000, '22KT', 2), 54960);
  assert.equal(estimateGoldValue(240000, '21KT', 2), 52500);
  assert.equal(estimateGoldValue(240000, '18KT', 2), 45000);
  assert.equal(estimateGoldValue(240000, '24KT', 0), null);
  assert.equal(estimateGoldValue(240000, '24KT', Number.POSITIVE_INFINITY), null);
  const freshRate = { bid: 240000, ask: 250000, updatedAt: new Date().toISOString() };
  assert.equal(statusFor(null, true, null), 'loading');
  assert.equal(statusFor(null, false, 'network failure'), 'unavailable');
  assert.equal(statusFor(freshRate, false, null), 'live');
  assert.equal(statusFor(freshRate, false, 'network failure'), 'last-known');
  assert.equal(statusFor({ ...freshRate, updatedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString() }, false, null), 'last-known');
  const homeHtml = renderToString(React.createElement(StaticRouter, { location: '/' }, React.createElement(Site)));
  const ratePageHtml = renderToString(React.createElement(StaticRouter, { location: '/gold-price-today/' }, React.createElement(Site)));
  assert.equal(homeHtml.includes('gold-rates'), false, 'homepage must not render the gold rate widget');
  assert.equal(ratePageHtml.includes('gold-rates'), true, 'gold price page must render the gold rate widget');
  assert.equal(ratePageHtml.includes('Gold value calculator'), true, 'calculator stays only on the gold price page');
  assert.equal(REQUEST_TIMEOUT_MS, 15_000);
  assert.equal(POLL_INTERVAL_MS, 10_000);
  assert.equal(retryAfterMs('60'), 60_000);

  const originalFetch = globalThis.fetch;
  try {
    let receivedOptions;
    globalThis.fetch = async (_url, options) => {
      receivedOptions = options;
      return new Response(JSON.stringify(sample), { status: 200, headers: { 'content-type': 'application/json' } });
    };
    const fetched = await fetchGoldRates();
    assert.equal(fetched.bid, 240000);
    assert.equal(receivedOptions.cache, 'no-store');
    assert.equal(receivedOptions.headers.apikey, process.env.VITE_SUPABASE_ANON_KEY);
    assert.equal(receivedOptions.headers.Authorization, `Bearer ${process.env.VITE_SUPABASE_ANON_KEY}`);

    globalThis.fetch = async () => new Response('denied', { status: 401 });
    await assert.rejects(fetchGoldRates(), /HTTP 401/);
    globalThis.fetch = async () => new Response('slow down', { status: 429, headers: { 'Retry-After': '60' } });
    await assert.rejects(fetchGoldRates(), (error) => error.status === 429 && error.retryAfterMs === 60_000);
    globalThis.fetch = async () => new Response('{bad json', { status: 200 });
    await assert.rejects(fetchGoldRates(), /invalid JSON/);
    globalThis.fetch = async () => { throw new TypeError('network down'); };
    await assert.rejects(fetchGoldRates(), /network down/);
    globalThis.fetch = async () => new Response(JSON.stringify(sample), { status: 200, headers: { 'content-type': 'application/json' } });
    assert.equal((await fetchGoldRates()).ask, 250000);

    const originalWindow = globalThis.window;
    globalThis.window = { setTimeout: (callback) => { callback(); return 1; }, clearTimeout: () => {} };
    globalThis.fetch = async (_url, options) => new Promise((_resolve, reject) => {
      if (options.signal.aborted) reject(options.signal.reason);
      else options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true });
    });
    await assert.rejects(fetchGoldRates(), /timed out/);
    globalThis.window = originalWindow;
  } finally {
    globalThis.fetch = originalFetch;
  }
  console.log('Gold rate parsing, request headers, error handling and calculations passed.');
} finally {
  await server.close();
}
