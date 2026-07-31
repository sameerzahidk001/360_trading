interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = { sm: 36, md: 52, lg: 72 }
  const s = sizes[size]

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="28" stroke="#f5900d" strokeWidth="2.5" fill="#101010" />
        <circle cx="32" cy="32" r="22" stroke="#ff6900" strokeWidth="1" strokeDasharray="4 3" fill="none" opacity="0.5" />
        <path d="M32 14 L32 50 M14 32 L50 32" stroke="#ff6900" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M20 44 L32 20 L44 44" stroke="#f5900d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="32" cy="32" r="4" fill="#fcb900" />
        <path d="M38 26 L44 20 L44 32 Z" fill="#f5900d" />
      </svg>
      {showText && (
        <>
          <span
            className={`font-bold tracking-widest bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent ${
              size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-lg' : 'text-sm'
            }`}
          >
            360 TRADING
          </span>
          <span className="text-[9px] tracking-[0.2em] text-muted uppercase">
            Trade Today, Wealth Tomorrow
          </span>
        </>
      )}
    </div>
  )
}
