export const GOLD_KARATS = [
  { karat: '24KT', purity: '100%', ratio: 1 },
  { karat: '22KT', purity: '91.6%', ratio: 0.916 },
  { karat: '21KT', purity: '87.5%', ratio: 0.875 },
  { karat: '18KT', purity: '75.0%', ratio: 0.75 }
] as const;

export type GoldKarat = (typeof GOLD_KARATS)[number]['karat'];

export function parseWeightGrams(value: string): number | null {
  if (value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function getKaratRate(base: number, karat: GoldKarat): number {
  const entry = GOLD_KARATS.find((item) => item.karat === karat);
  return base * (entry?.ratio ?? 1);
}

export function estimateGoldValue(buyingPricePerPawn: number, karat: GoldKarat, weightGrams: number): number | null {
  if (!Number.isFinite(buyingPricePerPawn) || buyingPricePerPawn <= 0) return null;
  if (!Number.isFinite(weightGrams) || weightGrams <= 0) return null;
  return (getKaratRate(buyingPricePerPawn, karat) / 8) * weightGrams;
}

export const formatLkr = (amount: number): string =>
  `LKR ${new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 }).format(Math.round(amount))}`;
