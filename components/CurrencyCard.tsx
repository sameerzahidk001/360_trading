'use client'

import Link from 'next/link'
import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import PriceRangeSlider from './PriceRangeSlider'
import type { LiveRate } from '@/lib/pairs'
import { formatRate } from '@/lib/pairs'

interface CurrencyCardProps {
  pair: LiveRate
  href?: string
}

export default function CurrencyCard({ pair, href }: CurrencyCardProps) {
  const trend =
    pair.change > 0.05 ? 'up' : pair.change < -0.05 ? 'down' : 'flat'

  const content = (
    <div className="rounded-xl bg-surface-2 border border-white/8 p-4 hover:border-primary/30 transition-all h-full">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-lg shrink-0 border border-white/5">
            {pair.flag}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm truncate">{pair.symbol}</p>
            <p className="text-[11px] text-muted truncate">{pair.name}</p>
          </div>
        </div>
        <div className="shrink-0">
          {trend === 'up' && <TrendingUp size={16} className="text-emerald-400" />}
          {trend === 'down' && <TrendingDown size={16} className="text-red-400" />}
          {trend === 'flat' && <Minus size={16} className="text-muted" />}
        </div>
      </div>

      <p className="text-2xl sm:text-3xl font-bold font-mono tracking-tight">
        {formatRate(pair.rate, pair.decimals)}
      </p>
      <p className="text-[11px] text-muted mt-1">
        Ask <span className="text-white/80 font-mono">{formatRate(pair.ask, pair.decimals)}</span>
      </p>

      <PriceRangeSlider
        low={pair.low}
        high={pair.high}
        current={pair.rate}
        decimals={pair.decimals}
      />
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    )
  }

  return content
}
