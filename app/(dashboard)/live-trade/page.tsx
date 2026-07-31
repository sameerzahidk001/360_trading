'use client'

import { Suspense, useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import DashboardHeader from '@/components/DashboardHeader'
import TradingChart from '@/components/TradingChart'
import type { LiveRate } from '@/lib/pairs'
import { formatRate } from '@/lib/pairs'

function LiveTradeContent() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const initialSymbol = searchParams.get('symbol') || 'EUR/USD'

  const [search, setSearch] = useState('')
  const [pairs, setPairs] = useState<LiveRate[]>([])
  const [selectedSymbol, setSelectedSymbol] = useState(initialSymbol)
  const [lotSize, setLotSize] = useState('0.1')
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY')
  const [orderMsg, setOrderMsg] = useState('')

  const loadRates = useCallback(async () => {
    const res = await fetch('/api/rates')
    const data = await res.json()
    if (data.pairs) setPairs(data.pairs)
  }, [])

  useEffect(() => {
    loadRates()
    const interval = setInterval(loadRates, 60000)
    return () => clearInterval(interval)
  }, [loadRates])

  useEffect(() => {
    setSelectedSymbol(initialSymbol)
  }, [initialSymbol])

  const selected = pairs.find((p) => p.symbol === selectedSymbol)
  const filtered = pairs.filter((p) =>
    p.symbol.toLowerCase().includes(search.toLowerCase()),
  )

  const handleOrder = () => {
    setOrderMsg(`${orderType} ${lotSize} lots ${selectedSymbol} placed successfully!`)
    setTimeout(() => setOrderMsg(''), 3000)
  }

  if (!user) return null

  return (
    <div className="space-y-4">
      <DashboardHeader search={search} onSearchChange={setSearch} title="Live Trade" />

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <TradingChart symbol={selectedSymbol} height={380} />

          {selected && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Bid', value: formatRate(selected.bid, selected.decimals) },
                { label: 'Ask', value: formatRate(selected.ask, selected.decimals) },
                { label: 'Day Low', value: formatRate(selected.low, selected.decimals), color: 'text-red-400' },
                { label: 'Day High', value: formatRate(selected.high, selected.decimals), color: 'text-emerald-400' },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-surface-2 border border-white/8">
                  <p className="text-[10px] text-muted uppercase">{item.label}</p>
                  <p className={`font-mono font-bold ${item.color ?? ''}`}>{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-primary/20 bg-surface-2 p-4">
            <h3 className="font-semibold mb-1">Place Order</h3>
            <p className="text-xs text-muted mb-4">Balance: ${user.balance.toLocaleString()}</p>

            <div className="flex gap-2 mb-4">
              {(['BUY', 'SELL'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${
                    orderType === type
                      ? type === 'BUY'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-red-500 text-white'
                      : 'bg-white/5 text-muted'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted">Symbol</label>
                <select
                  value={selectedSymbol}
                  onChange={(e) => setSelectedSymbol(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-surface border border-white/10 text-sm outline-none"
                >
                  {pairs.map((p) => (
                    <option key={p.symbol} value={p.symbol}>{p.symbol}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted">Lot Size</label>
                <input
                  type="number"
                  value={lotSize}
                  onChange={(e) => setLotSize(e.target.value)}
                  step="0.01"
                  min="0.01"
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-surface border border-white/10 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-muted">Stop Loss (optional)</label>
                <input
                  type="number"
                  placeholder="0.00000"
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-surface border border-white/10 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-muted">Take Profit (optional)</label>
                <input
                  type="number"
                  placeholder="0.00000"
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-surface border border-white/10 text-sm outline-none"
                />
              </div>
              <button
                onClick={handleOrder}
                className={`w-full py-3 rounded-lg font-bold text-sm ${
                  orderType === 'BUY'
                    ? 'bg-primary text-white hover:bg-primary-dim'
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {orderType} {selectedSymbol}
              </button>
              {orderMsg && <p className="text-xs text-primary text-center">{orderMsg}</p>}
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-surface-2 overflow-hidden max-h-64 overflow-y-auto">
            <div className="px-3 py-2 border-b border-white/8 text-xs font-semibold text-muted">
              Market Watch
            </div>
            {filtered.map((p) => (
              <button
                key={p.symbol}
                onClick={() => setSelectedSymbol(p.symbol)}
                className={`w-full px-3 py-2 flex justify-between text-sm hover:bg-white/5 ${
                  selectedSymbol === p.symbol ? 'bg-primary/10' : ''
                }`}
              >
                <span>{p.symbol}</span>
                <span className="font-mono">{formatRate(p.rate, p.decimals)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LiveTradePage() {
  return (
    <Suspense fallback={<div className="text-muted text-center py-12">Loading...</div>}>
      <LiveTradeContent />
    </Suspense>
  )
}
