import { useGoldRates } from '../hooks/useGoldRates';
import { formatLkr, getKaratRate, GOLD_KARATS } from '../utils/goldCalculations';
import { GOLD_RATE_UNIT_CONFIRMED } from '../services/goldRates';

function formattedTimestamp(value: string | null): string {
  if (!value) return 'Not yet available';
  return new Intl.DateTimeFormat('en-LK', {
    timeZone: 'Asia/Colombo', day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true
  }).format(new Date(value));
}

export function GoldRateStatus() {
  const { status } = useGoldRates();
  const label = status === 'live' ? 'Live' : status === 'last-known' ? 'Last Known' : status === 'loading' ? 'Loading' : 'Unavailable';
  return <span className={`gold-rate-status gold-rate-status-${status}`} role="status">{label}</span>;
}

export default function GoldRates() {
  const { rates, loading, status, sourceUpdatedAt } = useGoldRates();
  return <section className="gold-rates" aria-labelledby="gold-rates-title">
    <header className="gold-rates-header">
      <div>
        <div className="gold-rates-eyebrow">Sri Lanka Gold Rate Today</div>
        <h2 id="gold-rates-title">Sri Lanka Gold Rate Today</h2>
        <p>Gold buying and selling prices based on the latest available Ran Lanka Gold Buyers rates.</p>
      </div>
      <GoldRateStatus/>
    </header>
    <div className="gold-rates-updated">Source updated <time dateTime={sourceUpdatedAt ?? undefined}>{formattedTimestamp(sourceUpdatedAt)}</time></div>
    {!rates && <div className="gold-rates-unavailable" role="status">
      <p>{loading ? 'Loading the latest available gold rates…' : 'Gold rates are currently unavailable. Please contact us for the latest prices.'}</p>
      {!loading && <a className="button button-dark" href="tel:+94712714714">Call for current prices</a>}
    </div>}
    <div className="gold-rates-table-wrap">
      <table className="gold-rates-table">
        <thead><tr><th scope="col">Karat</th><th scope="col">Purity</th><th scope="col">Buying Price (LKR)</th><th scope="col">Selling Price (LKR)</th></tr></thead>
        <tbody>{GOLD_KARATS.map((row) => <tr key={row.karat}>
          <th scope="row"><span className="gold-karat-badge">{row.karat}</span></th>
          <td>{row.purity}</td>
          <td className="gold-buy-price">{rates ? formatLkr(getKaratRate(rates.bid, row.karat)) : 'Unavailable'}{rates && row.ratio < 1 && <small className="gold-estimate-label">Estimate</small>}</td>
          <td className="gold-sell-price">{rates ? formatLkr(getKaratRate(rates.ask, row.karat)) : 'Unavailable'}{rates && row.ratio < 1 && <small className="gold-estimate-label">Estimate</small>}</td>
        </tr>)}</tbody>
      </table>
    </div>
      <div className="gold-rates-definitions"><p><b>Buying Price</b><span>The amount we pay when you sell gold to us.</span></p><p><b>Selling Price</b><span>The amount you pay when purchasing gold from us.</span></p></div>
      <p className="gold-rates-unit">{GOLD_RATE_UNIT_CONFIRMED ? 'Rates per pawn (8g). ' : 'The source unit has not been verified; per-pawn (8g) rates are not confirmed. '}Lower-karat prices are estimates derived from the 24KT base rate. Final valuation depends on verified purity, weight and applicable adjustments.</p>
    {rates && status === 'last-known' && <p className="gold-rates-stale" role="status">These are last known rates and may be outdated. Confirm current prices before relying on them.</p>}
    <footer className="gold-rates-footer"><span>Source: <a href="https://ranlankagoldbuyer.com/gold-rate" target="_blank" rel="noopener noreferrer">Ran Lanka Gold Buyers</a></span></footer>
  </section>;
}
