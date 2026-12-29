import { useContext } from 'react';
import { GoldRatesContext } from '../context/GoldRatesProvider';

export function useGoldRates() {
  const value = useContext(GoldRatesContext);
  if (!value) throw new Error('useGoldRates must be used inside GoldRatesProvider.');
  return value;
}
