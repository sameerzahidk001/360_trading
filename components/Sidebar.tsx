'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  TrendingUp,
  ArrowDownToLine,
  ArrowUpFromLine,
  User,
  BarChart3,
  KeyRound,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import Logo from './Logo'

const mainMenu = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/live-trade', icon: TrendingUp, label: 'Live Trade' },
  { href: '/deposits', icon: ArrowDownToLine, label: 'Deposits' },
  { href: '/withdraw', icon: ArrowUpFromLine, label: 'Withdraw' },
]

const profileMenu = [
  { href: '/profile', icon: User, label: 'My Profile' },
  { href: '/markets', icon: BarChart3, label: 'Markets' },
  { href: '/change-password', icon: KeyRound, label: 'Change Password' },
]

function NavItem({
  href,
  icon: Icon,
  label,
  active,
  onClick,
}: {
  href: string
  icon: React.ComponentType<{ size?: number }>
  label: string
  active: boolean
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group ${
        active
          ? 'bg-primary/10 text-primary border border-primary/40 font-medium'
          : 'text-muted hover:bg-white/5 hover:text-white border border-transparent'
      }`}
    >
      <span className="flex items-center gap-3">
        <Icon size={18} />
        {label}
      </span>
      {active && <ChevronRight size={14} className="text-primary" />}
    </Link>
  )
}

export default function Sidebar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const close = () => setOpen(false)

  const nav = (
    <>
      <div className="p-4 border-b border-white/10">
        <Logo size="sm" />
        <p className="text-[10px] text-primary tracking-widest uppercase mt-2 font-semibold">
          360 Trading Forex
        </p>
        {user && (
          <p className="text-[11px] text-muted mt-2 truncate">
            ID: {user.username} · {user.name}
          </p>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted px-3 mb-2">Main Menu</p>
          <nav className="space-y-1">
            {mainMenu.map((item) => (
              <NavItem
                key={item.href}
                {...item}
                active={pathname === item.href}
                onClick={close}
              />
            ))}
          </nav>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted px-3 mb-2">Profile</p>
          <nav className="space-y-1">
            {profileMenu.map((item) => (
              <NavItem
                key={item.href}
                {...item}
                active={pathname === item.href}
                onClick={close}
              />
            ))}
          </nav>
        </div>
      </div>

      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted hover:bg-red-500/10 hover:text-red-400 w-full transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  )

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-surface border border-white/10"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-60 bg-[#0a0a0a] border-r border-white/10 flex flex-col transform transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {nav}
      </aside>
    </>
  )
}
