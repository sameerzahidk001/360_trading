'use client'

import { useEffect, useState, useCallback } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import DashboardHeader from '@/components/DashboardHeader'
import type { LiveRate } from '@/lib/pairs'
import { formatRate } from '@/lib/pairs'

const categories = ['All', 'Forex', 'Metals', 'Crypto']

function getCategory(symbol: string): string {
  if (symbol.startsWith('XAU') || symbol.startsWith('XAG')) return 'Metals'
  if (symbol.startsWith('BTC') || symbol.startsWith('ETH')) return 'Crypto'
  return 'Forex'
}

export default function MarketsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [pairs, setPairs] = useState<LiveRate[]>([])
  const [loading, setLoading] = useState(true)

  const loadRates = useCallback(async () => {
    try {
      const res = await fetch('/api/rates')
      const data = await res.json()
      if (data.pairs) setPairs(data.pairs)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRates()
    const interval = setInterval(loadRates, 60000)
    return () => clearInterval(interval)
  }, [loadRates])

  const filtered = pairs.filter((m) => {
    const cat = getCategory(m.symbol)
    const matchCat = category === 'All' || cat === category
    const matchSearch =
      m.symbol.toLowerCase().includes(search.toLowerCase()) ||
      m.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div>
      <DashboardHeader search={search} onSearchChange={setSearch} title="Markets" />

      <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-colors ${
              category === c
                ? 'bg-primary text-white font-medium'
                : 'bg-surface-2 border border-white/10 text-muted hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/8 bg-surface-2 overflow-hidden">
        <div className="hidden sm:grid grid-cols-6 px-4 py-3 border-b border-white/8 text-xs text-muted font-medium">
          <span className="col-span-2">Instrument</span>
          <span className="text-right">Bid</span>
          <span className="text-right">Ask</span>
          <span className="text-right">Price</span>
          <span className="text-right">Change</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-muted">Loading live rates...</div>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map((m) => (
              <div
                key={m.symbol}
                className="grid grid-cols-2 sm:grid-cols-6 px-4 py-3 items-center hover:bg-white/3 transition-colors"
              >
                <div className="col-span-2 flex items-center gap-2">
                  <span className="text-lg">{m.flag}</span>
                  <div>
                    <p className="text-sm font-medium">{m.symbol}</p>
                    <p className="text-xs text-muted">{m.name}</p>
                  </div>
                </div>
                <p className="hidden sm:block text-sm text-right font-mono text-muted">
                  {formatRate(m.bid, m.decimals)}
                </p>
                <p className="hidden sm:block text-sm text-right font-mono text-muted">
                  {formatRate(m.ask, m.decimals)}
                </p>
                <p className="text-sm text-right font-mono font-medium">
                  {formatRate(m.rate, m.decimals)}
                </p>
                <p className={`text-sm text-right flex items-center justify-end gap-1 ${
                  m.change >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {m.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {m.change >= 0 ? '+' : ''}{m.change.toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
