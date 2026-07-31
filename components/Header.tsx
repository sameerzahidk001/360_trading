'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import Logo from './Logo'

export default function Header() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-[14px] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo size="sm" showText={false} />
          <span className="font-bold text-primary tracking-wider text-sm hidden sm:block">360 TRADING</span>
        </Link>
        <nav className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-dim transition-colors"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg border border-white/10 text-sm hover:bg-white/5 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg border border-primary/40 text-primary text-sm hover:bg-primary/10 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-dim transition-colors"
              >
                Join Now
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
