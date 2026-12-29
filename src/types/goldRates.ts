export interface GoldRateRow {
  kt24_bid_base: number | string;
  kt24_ask_base: number | string;
  updated_at: string;
}

export interface GoldRateData {
  bid: number;
  ask: number;
  updatedAt: string;
}

export type GoldRateStatus = 'loading' | 'live' | 'last-known' | 'unavailable';

export interface GoldRatesState {
  rates: GoldRateData | null;
  loading: boolean;
  error: string | null;
  sourceUpdatedAt: string | null;
  lastCheckedAt: string | null;
  status: GoldRateStatus;
  refresh: () => Promise<void>;
}
