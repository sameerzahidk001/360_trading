'use client'

import { Search, Settings } from 'lucide-react'

interface DashboardHeaderProps {
  search: string
  onSearchChange: (v: string) => void
  title?: string
}

export default function DashboardHeader({ search, onSearchChange, title }: DashboardHeaderProps) {
  return (
    <div className="flex items-center gap-4 mb-6">
      {title && (
        <h1 className="text-lg font-semibold hidden lg:block shrink-0">{title}</h1>
      )}
      <div className="flex-1 max-w-xl mx-auto relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search"
          className="w-full pl-9 pr-4 py-2.5 rounded-full bg-surface-2 border border-white/10 text-sm outline-none focus:border-primary/40 placeholder:text-muted"
        />
      </div>
      <button
        type="button"
        className="p-2.5 rounded-full bg-surface-2 border border-white/10 text-muted hover:text-white hover:border-primary/30 transition-colors shrink-0"
        aria-label="Settings"
      >
        <Settings size={18} />
      </button>
    </div>
  )
}
