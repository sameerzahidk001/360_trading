import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#101010] border-t border-white/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo size="sm" />
          <div className="flex gap-6 text-sm text-muted">
            <Link href="/login" className="hover:text-primary transition-colors">Login</Link>
            <Link href="/register" className="hover:text-primary transition-colors">Register</Link>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            <a href="#support" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
        <p className="text-center text-muted text-xs mt-8">
          © 2026 360 Trading, All Copyright reserved.
        </p>
      </div>
    </footer>
  )
}
