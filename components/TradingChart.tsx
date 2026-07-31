'use client'

import { useEffect, useRef } from 'react'
import { createChart, ColorType, CandlestickSeries, type IChartApi, type ISeriesApi, type CandlestickData, type Time } from 'lightweight-charts'

interface TradingChartProps {
  symbol?: string
  height?: number
}

function generateCandles(count = 100): CandlestickData<Time>[] {
  const data: CandlestickData<Time>[] = []
  let price = 5928
  const now = Math.floor(Date.now() / 1000)
  for (let i = count; i >= 0; i--) {
    const open = price
    const change = (Math.random() - 0.48) * 30
    const close = open + change
    const high = Math.max(open, close) + Math.random() * 15
    const low = Math.min(open, close) - Math.random() * 15
    data.push({ time: (now - i * 3600) as Time, open, high, low, close })
    price = close
  }
  return data
}

export default function TradingChart({ symbol = 'XAU/USD', height = 320 }: TradingChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const chart = createChart(containerRef.current, {
      height,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { color: 'rgba(255,255,255,0.04)' },
        horzLines: { color: 'rgba(255,255,255,0.04)' },
      },
      crosshair: { mode: 1 },
      rightPriceScale: { borderColor: 'rgba(255,255,255,0.08)' },
      timeScale: { borderColor: 'rgba(255,255,255,0.08)' },
    })

    const series = chart.addSeries(CandlestickSeries, {
      upColor: '#f5900d',
      downColor: '#ef4444',
      borderUpColor: '#f5900d',
      borderDownColor: '#ef4444',
      wickUpColor: '#f5900d',
      wickDownColor: '#ef4444',
    })

    series.setData(generateCandles())
    chart.timeScale().fitContent()

    chartRef.current = chart
    seriesRef.current = series

    const handleResize = () => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth })
      }
    }
    window.addEventListener('resize', handleResize)
    handleResize()

    const interval = setInterval(() => {
      const last = series.data()[series.data().length - 1] as CandlestickData<Time> | undefined
      if (!last) return
      const close = last.close + (Math.random() - 0.48) * 5
      const candle: CandlestickData<Time> = {
        time: (Math.floor(Date.now() / 1000)) as Time,
        open: last.close,
        high: Math.max(last.close, close) + Math.random() * 3,
        low: Math.min(last.close, close) - Math.random() * 3,
        close,
      }
      series.update(candle)
    }, 3000)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [height])

  return (
    <div className="rounded-xl border border-primary/15 bg-surface/80 overflow-hidden">
      <div className="px-4 py-3 border-b border-white/6 flex items-center justify-between">
        <span className="font-semibold text-sm">{symbol}</span>
        <span className="text-xs text-muted">Live · 1H</span>
      </div>
      <div ref={containerRef} className="w-full" />
    </div>
  )
}
