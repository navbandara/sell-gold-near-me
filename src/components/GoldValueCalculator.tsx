import { useMemo, useState } from 'react';
import { useGoldRates } from '../hooks/useGoldRates';
import { estimateGoldValue, formatLkr, GOLD_KARATS, parseWeightGrams, type GoldKarat } from '../utils/goldCalculations';

export default function GoldValueCalculator() {
  const [karat, setKarat] = useState<GoldKarat>('24KT');
  const [weight, setWeight] = useState('1');
  const { rates, status, error } = useGoldRates();
  const parsedWeight = parseWeightGrams(weight);
  const invalidWeight = weight.trim() !== '' && parsedWeight === null;
  const value = useMemo(() => rates && parsedWeight !== null
    ? estimateGoldValue(rates.bid, karat, parsedWeight)
    : null, [rates, karat, parsedWeight]);

  let message = 'Enter a weight greater than zero to see an estimate.';
  if (invalidWeight) message = 'Enter a valid weight greater than zero.';
  else if (!rates) message = error ? 'Live buying rates are unavailable. The page will retry automatically.' : 'An estimate is unavailable until a valid current rate is received.';
  else if (parsedWeight === null) message = 'Enter a weight greater than zero to see an estimate.';
  else if (status === 'last-known') message = 'Estimate based on last known rates; confirm the current rate before relying on it.';
  else message = 'Estimate based on the latest available buying rate.';

  return <section className="calculator gold-value-calculator" aria-labelledby="gold-calculator-title">
    <h2 className="calc-heading" id="gold-calculator-title">Gold value calculator</h2>
    <p className="gold-calculator-intro">Estimate what your gold may be worth using its weight and the latest buying rate.</p>
    <div className="calc-fields">
      <label>Gold purity<select value={karat} onChange={(event) => setKarat(event.target.value as GoldKarat)}>{GOLD_KARATS.map(({ karat: option }) => <option key={option} value={option}>{option}</option>)}</select></label>
      <label>Weight in grams<input type="number" min="0" step="0.01" inputMode="decimal" value={weight} onChange={(event) => setWeight(event.target.value)} aria-invalid={invalidWeight}/></label>
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Estimated Gold Value</span>
      <strong>{value === null ? '—' : formatLkr(value)}</strong>
      <small>{message}</small>
    </div>
    <p className="fine-print">Estimated value only. Final valuation depends on verified purity, weight and applicable adjustments. Rates are per pawn (8g).</p>
  </section>;
}
