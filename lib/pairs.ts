export interface CurrencyPairConfig {
  symbol: string
  name: string
  flag: string
  /** How to compute rate from Frankfurter EUR-base snapshot */
  compute: (rates: Record<string, number>) => number
  decimals: number
  spreadPips?: number
}

/** Frankfurter returns rates with EUR as base (1 EUR = X currency) */
export const FOREX_PAIRS: CurrencyPairConfig[] = [
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    flag: '🇪🇺',
    compute: (r) => r.USD,
    decimals: 5,
  },
  {
    symbol: 'GBP/USD',
    name: 'British Pound / US Dollar',
    flag: '🇬🇧',
    compute: (r) => r.USD / r.GBP,
    decimals: 5,
  },
  {
    symbol: 'NZD/USD',
    name: 'New Zealand Dollar / US Dollar',
    flag: '🇳🇿',
    compute: (r) => r.USD / r.NZD,
    decimals: 5,
  },
  {
    symbol: 'AUD/USD',
    name: 'Australian Dollar / US Dollar',
    flag: '🇦🇺',
    compute: (r) => r.USD / r.AUD,
    decimals: 5,
  },
  {
    symbol: 'USD/JPY',
    name: 'US Dollar / Japanese Yen',
    flag: '🇯🇵',
    compute: (r) => r.JPY / r.USD,
    decimals: 3,
  },
  {
    symbol: 'USD/CAD',
    name: 'US Dollar / Canadian Dollar',
    flag: '🇨🇦',
    compute: (r) => r.CAD / r.USD,
    decimals: 5,
  },
  {
    symbol: 'USD/CHF',
    name: 'US Dollar / Swiss Franc',
    flag: '🇨🇭',
    compute: (r) => r.CHF / r.USD,
    decimals: 5,
  },
  {
    symbol: 'EUR/GBP',
    name: 'Euro / British Pound',
    flag: '🇪🇺',
    compute: (r) => r.GBP,
    decimals: 5,
  },
  {
    symbol: 'EUR/JPY',
    name: 'Euro / Japanese Yen',
    flag: '🇪🇺',
    compute: (r) => r.JPY,
    decimals: 3,
  },
  {
    symbol: 'GBP/JPY',
    name: 'British Pound / Japanese Yen',
    flag: '🇬🇧',
    compute: (r) => r.JPY / r.GBP,
    decimals: 3,
  },
  {
    symbol: 'EUR/AUD',
    name: 'Euro / Australian Dollar',
    flag: '🇪🇺',
    compute: (r) => r.AUD,
    decimals: 5,
  },
  {
    symbol: 'EUR/CAD',
    name: 'Euro / Canadian Dollar',
    flag: '🇪🇺',
    compute: (r) => r.CAD,
    decimals: 5,
  },
]

export interface LiveRate {
  symbol: string
  name: string
  flag: string
  rate: number
  ask: number
  bid: number
  low: number
  high: number
  change: number
  decimals: number
}

export function spreadForPair(symbol: string, rate: number): number {
  if (symbol.includes('JPY')) return 0.02
  if (rate > 100) return 0.05
  return 0.00008
}

export function formatRate(rate: number, decimals: number): string {
  return rate.toFixed(decimals)
}
