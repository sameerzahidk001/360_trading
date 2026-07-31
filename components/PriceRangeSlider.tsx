'use client'

interface PriceRangeSliderProps {
  low: number
  high: number
  current: number
  decimals?: number
}

export default function PriceRangeSlider({ low, high, current, decimals = 5 }: PriceRangeSliderProps) {
  const range = high - low || 0.0001
  const pct = Math.min(100, Math.max(0, ((current - low) / range) * 100))

  return (
    <div className="mt-3">
      <div className="relative h-1.5 rounded-full overflow-hidden flex">
        <div className="flex-1 bg-red-500/80" />
        <div className="flex-1 bg-emerald-500/80" />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 border-surface-2 shadow-md"
          style={{ left: `calc(${pct}% - 5px)` }}
        />
      </div>
      <div className="flex justify-between mt-1.5 text-[11px] font-mono">
        <span className="text-red-400">{low.toFixed(decimals)}</span>
        <span className="text-emerald-400">{high.toFixed(decimals)}</span>
      </div>
    </div>
  )
}
