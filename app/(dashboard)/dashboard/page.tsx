'use client'

import { useEffect, useState, useCallback } from 'react'
import DashboardHeader from '@/components/DashboardHeader'
import CurrencyCard from '@/components/CurrencyCard'
import type { LiveRate } from '@/lib/pairs'

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [pairs, setPairs] = useState<LiveRate[]>([])
  const [updatedAt, setUpdatedAt] = useState('')
  const [loading, setLoading] = useState(true)

  const loadRates = useCallback(async () => {
    try {
      const res = await fetch('/api/rates')
      const data = await res.json()
      if (data.pairs) {
        setPairs(data.pairs)
        setUpdatedAt(data.updatedAt)
      }
    } catch {
      /* keep previous */
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRates()
    const interval = setInterval(loadRates, 60000)
    return () => clearInterval(interval)
  }, [loadRates])

  const filtered = pairs.filter(
    (p) =>
      p.symbol.toLowerCase().includes(search.toLowerCase()) ||
      p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div>
      <DashboardHeader search={search} onSearchChange={setSearch} />

      {updatedAt && (
        <p className="text-[11px] text-muted mb-4 text-center">
          Live rates · Updated {updatedAt} · Frankfurter API
        </p>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="h-44 rounded-xl bg-surface-2 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((pair) => (
            <CurrencyCard
              key={pair.symbol}
              pair={pair}
              href={`/live-trade?symbol=${encodeURIComponent(pair.symbol)}`}
            />
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <p className="text-center text-muted py-12">No pairs match your search.</p>
      )}
    </div>
  )
}
