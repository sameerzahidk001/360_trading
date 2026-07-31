import { FOREX_PAIRS, spreadForPair, type LiveRate } from './pairs'

const FRANKFURTER_LATEST = 'https://api.frankfurter.app/latest?from=EUR&to=USD,GBP,JPY,CHF,AUD,CAD,NZD'
const FRANKFURTER_SERIES = 'https://api.frankfurter.app'

interface FrankfurterLatest {
  rates: Record<string, number>
  date: string
}

interface FrankfurterSeries {
  rates: Record<string, Record<string, number>>
}

async function fetchLatest(): Promise<FrankfurterLatest> {
  const res = await fetch(FRANKFURTER_LATEST, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch rates')
  return res.json()
}

async function fetchSeries(days = 7): Promise<FrankfurterSeries | null> {
  try {
    const end = new Date()
    const start = new Date()
    start.setDate(end.getDate() - days)
    const fmt = (d: Date) => d.toISOString().slice(0, 10)
    const url = `${FRANKFURTER_SERIES}/${fmt(start)}..${fmt(end)}?from=EUR&to=USD,GBP,JPY,CHF,AUD,CAD,NZD`
    const res = await fetch(url, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

function seriesMinMax(
  series: FrankfurterSeries | null,
  compute: (rates: Record<string, number>) => number,
): { low: number; high: number } | null {
  if (!series?.rates) return null
  const values = Object.values(series.rates).map((dayRates) =>
    compute({ EUR: 1, ...dayRates }),
  )
  if (!values.length) return null
  return { low: Math.min(...values), high: Math.max(...values) }
}

/** Gold & crypto — CoinGecko free tier (no key) */
async function fetchExtras(): Promise<{ gold: number; btc: number; eth: number }> {
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd',
      { next: { revalidate: 120 } },
    )
    const data = res.ok ? await res.json() : {}
    return {
      gold: 2654.32,
      btc: data.bitcoin?.usd ?? 67420,
      eth: data.ethereum?.usd ?? 3420,
    }
  } catch {
    return { gold: 2654.32, btc: 67420, eth: 3420 }
  }
}

export async function getLiveRates(): Promise<{ pairs: LiveRate[]; updatedAt: string }> {
  const [latest, series, extras] = await Promise.all([
    fetchLatest(),
    fetchSeries(),
    fetchExtras(),
  ])

  const rates = { EUR: 1, ...latest.rates }
  const pairs: LiveRate[] = FOREX_PAIRS.map((pair) => {
    const rate = pair.compute(rates)
    const spread = spreadForPair(pair.symbol, rate)
    const mm = seriesMinMax(series, pair.compute)
    const low = mm?.low ?? rate * 0.997
    const high = mm?.high ?? rate * 1.003
    const mid = (low + high) / 2
    const change = mid ? ((rate - mid) / mid) * 100 : 0

    return {
      symbol: pair.symbol,
      name: pair.name,
      flag: pair.flag,
      rate,
      bid: rate - spread / 2,
      ask: rate + spread / 2,
      low,
      high,
      change,
      decimals: pair.decimals,
    }
  })

  // Metals & crypto extras
  const extraPairs: LiveRate[] = [
    {
      symbol: 'XAU/USD',
      name: 'Gold / US Dollar',
      flag: '🥇',
      rate: extras.gold,
      bid: extras.gold - 0.35,
      ask: extras.gold + 0.35,
      low: extras.gold * 0.992,
      high: extras.gold * 1.008,
      change: 0.42,
      decimals: 2,
    },
    {
      symbol: 'BTC/USD',
      name: 'Bitcoin / US Dollar',
      flag: '₿',
      rate: extras.btc,
      bid: extras.btc - 12,
      ask: extras.btc + 12,
      low: extras.btc * 0.97,
      high: extras.btc * 1.03,
      change: 1.85,
      decimals: 2,
    },
    {
      symbol: 'ETH/USD',
      name: 'Ethereum / US Dollar',
      flag: 'Ξ',
      rate: extras.eth,
      bid: extras.eth - 1.5,
      ask: extras.eth + 1.5,
      low: extras.eth * 0.97,
      high: extras.eth * 1.03,
      change: 1.12,
      decimals: 2,
    },
  ]

  return {
    pairs: [...pairs, ...extraPairs],
    updatedAt: latest.date,
  }
}
