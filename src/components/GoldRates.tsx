import { useEffect, useRef, useState } from 'react';
import { useGoldRates } from '../hooks/useGoldRates';
import { formatLkr, getKaratRate, GOLD_KARATS } from '../utils/goldCalculations';
import { GOLD_RATE_UNIT_CONFIRMED } from '../services/goldRates';

function formattedTimestamp(value: string | null): string {
  if (!value) return 'Not yet available';
  return new Intl.DateTimeFormat('en-LK', {
    timeZone: 'Asia/Colombo', day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true
  }).format(new Date(value));
}

export function GoldRateStatus() {
  const { status } = useGoldRates();
  const label = status === 'live' ? 'Live' : status === 'last-known' ? 'Last Known' : status === 'loading' ? 'Loading' : 'Unavailable';
  return <span className={`gold-rate-status gold-rate-status-${status}`} role="status">{label}</span>;
}

function readableRateError(error: string | null): string {
  if (!error) return 'The rate source did not return usable data.';
  if (error === 'Gold rate service is not configured.') {
    return 'Gold rates are not configured for this build. Set VITE_GOLD_RATES_URL and VITE_SUPABASE_ANON_KEY in the hosting build environment, then redeploy.';
  }
  if (/HTTP 401|HTTP 403/.test(error)) return 'The rate service rejected its public key. Check VITE_SUPABASE_ANON_KEY in the hosting build environment.';
  if (/HTTP 429/.test(error)) return 'The rate service is temporarily limiting requests. It will be checked again automatically.';
  if (/timed out/i.test(error)) return 'The rate service did not respond in time. It will be checked again automatically.';
  if (/invalid JSON|valid record|usable data/i.test(error)) return 'The rate service returned data in an unexpected format. It will be checked again automatically.';
  if (/HTTP 5\d\d/.test(error)) return 'The rate service is temporarily unavailable. It will be checked again automatically.';
  return 'The rate service could not be reached. Check your connection or try again.';
}

export default function GoldRates() {
  const { rates, loading, error, refresh, status, sourceUpdatedAt, lastCheckedAt } = useGoldRates();
  const previousPrices = useRef<Record<string, number> | null>(null);
  const animationTimer = useRef<number | null>(null);
  const [changedPrices, setChangedPrices] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (!rates) return;
    const currentPrices: Record<string, number> = {};
    for (const row of GOLD_KARATS) {
      currentPrices[`buy-${row.karat}`] = getKaratRate(rates.bid, row.karat);
      currentPrices[`sell-${row.karat}`] = getKaratRate(rates.ask, row.karat);
    }
    if (previousPrices.current) {
      const changed = new Set(Object.keys(currentPrices).filter((key) => currentPrices[key] !== previousPrices.current?.[key]));
      if (changed.size > 0) {
        setChangedPrices(changed);
        if (animationTimer.current !== null) window.clearTimeout(animationTimer.current);
        animationTimer.current = window.setTimeout(() => {
          setChangedPrices(new Set());
          animationTimer.current = null;
        }, 1_800);
      }
    }
    previousPrices.current = currentPrices;
  }, [rates]);

  useEffect(() => () => {
    if (animationTimer.current !== null) window.clearTimeout(animationTimer.current);
  }, []);

  return <section className="gold-rates" aria-labelledby="gold-rates-title">
    <header className="gold-rates-header">
      <div>
        <div className="gold-rates-eyebrow">Sri Lanka Gold Rate Today</div>
        <h2 id="gold-rates-title">Sri Lanka Gold Rate Today</h2>
        <p>Check the latest available gold buying and selling rates in Sri Lanka.</p>
      </div>
      <GoldRateStatus/>
    </header>
    <div className="gold-rates-updated"><span>Rate data updated <time dateTime={sourceUpdatedAt ?? undefined}>{formattedTimestamp(sourceUpdatedAt)}</time></span>{lastCheckedAt && <span>Last checked <time dateTime={lastCheckedAt}>{formattedTimestamp(lastCheckedAt)}</time></span>}</div>
    {!rates && <div className="gold-rates-unavailable" role="status">
      <p>{loading ? 'Loading the latest available gold rates…' : readableRateError(error)}</p>
      {!loading && <button className="button button-dark" type="button" onClick={() => void refresh()}>Try again</button>}
    </div>}
    <div className="gold-rates-table-wrap">
      <table className="gold-rates-table">
        <thead><tr><th scope="col">Karat</th><th scope="col">Purity</th><th scope="col">Buying Price (LKR)</th><th scope="col">Selling Price (LKR)</th></tr></thead>
        <tbody>{GOLD_KARATS.map((row) => <tr key={row.karat}>
          <th scope="row"><span className="gold-karat-badge">{row.karat}</span></th>
          <td>{row.purity}</td>
          <td className="gold-buy-price"><span className={changedPrices.has(`buy-${row.karat}`) ? 'gold-rate-value gold-rate-value-changed' : 'gold-rate-value'}>{rates ? formatLkr(getKaratRate(rates.bid, row.karat)) : 'Unavailable'}</span>{rates && row.ratio < 1 && <small className="gold-estimate-label">Estimate</small>}</td>
          <td className="gold-sell-price"><span className={changedPrices.has(`sell-${row.karat}`) ? 'gold-rate-value gold-rate-value-changed' : 'gold-rate-value'}>{rates ? formatLkr(getKaratRate(rates.ask, row.karat)) : 'Unavailable'}</span>{rates && row.ratio < 1 && <small className="gold-estimate-label">Estimate</small>}</td>
        </tr>)}</tbody>
      </table>
    </div>
      <div className="gold-rates-definitions"><p><b>Buying Price</b><span>An indicative rate a buyer may use when assessing gold for purchase.</span></p><p><b>Selling Price</b><span>An indicative rate quoted when gold is offered for sale.</span></p></div>
      <p className="gold-rates-unit">{GOLD_RATE_UNIT_CONFIRMED ? 'Rates per pawn (8g). ' : 'The source unit has not been verified; per-pawn (8g) rates are not confirmed. '}Lower-karat prices are estimates derived from the 24KT base rate. Final valuation depends on verified purity, weight and applicable adjustments.</p>
    {rates && status === 'last-known' && <p className="gold-rates-stale" role="status">These are last known rates and may be outdated. Confirm current prices before relying on them.</p>}
  </section>;
}
