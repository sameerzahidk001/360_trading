import Link from 'next/link'
import {
  TrendingUp,
  Shield,
  Zap,
  Globe,
  Bitcoin,
  BarChart3,
  Star,
  MessageCircle,
  Mail,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const instruments = [
  { icon: Globe, title: 'Forex', desc: 'Trade major, minor, and exotic currency pairs with real-time data.' },
  { icon: BarChart3, title: 'Commodities', desc: 'Diversify with oil, natural gas, and essential commodities.' },
  { icon: TrendingUp, title: 'Metals', desc: 'Access gold, silver, and precious metals for hedging strategies.' },
  { icon: Zap, title: 'Indices', desc: 'Speculate on S&P 500, NASDAQ, DAX, and global indices.' },
  { icon: Bitcoin, title: 'Cryptocurrencies', desc: 'Trade Bitcoin, Ethereum, and major cryptos 24/7.' },
  { icon: Shield, title: 'Shares', desc: 'Take positions on leading global stocks without owning assets.' },
]

const accounts = [
  { name: 'Standard', deposit: '$1,000', spread: 'from 2 pips', commission: 'None', tier: 'Entry Level' },
  { name: 'Pro', deposit: '$5,000', spread: '1.2 pips avg', commission: '6 USD', tier: 'Popular', highlight: true },
  { name: 'Raw', deposit: '$10,000', spread: 'from 0.6 pips', commission: '$10 USD', tier: 'Professional' },
  { name: 'Elite', deposit: '$25,000', spread: 'from 2 pips', commission: 'None', tier: 'Premium' },
]

const testimonials = [
  { name: 'Rahul K.', role: 'Forex Trader, India', text: 'The data delivery speed is incredible. Fills are almost instant.' },
  { name: 'Sarah M.', role: 'Day Trader, UK', text: 'Withdrawals hit my bank in under 2 minutes. 360 Trading is the real deal.' },
  { name: 'Deepak N.', role: 'Beginner, India', text: 'So intuitive that I was placing trades confidently within my first week.' },
]

const faqs = [
  { q: 'What is the minimum deposit to start trading?', a: 'You can start with as little as $1,000 on our Standard account. We also offer demo accounts for practice.' },
  { q: 'Is my money safe with 360 Trading?', a: 'We offer negative balance protection, ensuring your losses never exceed your account balance.' },
  { q: 'How can I start trading?', a: 'Download our app, register, complete verification, fund your account, and start trading.' },
  { q: 'What is Margin?', a: 'Margin is the amount required to open and maintain a position, allowing you to control larger trades with smaller capital.' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-body relative">
      <div className="bg-glow" />
      <Header />

      {/* Hero */}
      <section className="relative px-4 pt-12 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-sm font-medium mb-4 flex items-center gap-2">
              Trade Smarter. Grow Faster. <ArrowRight size={16} />
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Trade With Trust,
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Grow With Confidence
              </span>
            </h1>
            <p className="text-muted text-lg mb-8 max-w-lg">
              Join thousands of traders who trust 360 Trading for secure systems, real-time data, and strategic trading tools.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dim transition-colors">
                Get Started
              </Link>
              <Link href="/login" className="px-6 py-3 rounded-xl border border-white/15 hover:bg-white/5 transition-colors">
                Log In
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-surface/80 p-6 backdrop-blur">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted">XAU/USD · Gold</span>
              <span className="text-xs px-2 py-1 rounded bg-primary/15 text-primary">Live</span>
            </div>
            <p className="text-3xl font-bold text-gold mb-1">$5,928.03</p>
            <p className="text-primary text-sm mb-6">+1.24% today</p>
            <div className="rounded-xl bg-surface-2 p-4 mb-4">
              <p className="text-sm font-medium mb-3">Easy INR Deposit</p>
              <div className="flex gap-2 text-xs text-muted mb-3">
                <span className="px-2 py-1 rounded bg-white/5">UPI</span>
                <span className="px-2 py-1 rounded bg-white/5">IMPS</span>
                <span className="px-2 py-1 rounded bg-white/5">Net Banking</span>
              </div>
              <p className="text-2xl font-bold">₹25,000 <span className="text-sm text-muted font-normal">INR</span></p>
              <p className="text-xs text-muted mt-1">~ $298.50 USD · Processing ~2 min</p>
            </div>
            <Link href="/register" className="block text-center py-3 rounded-xl bg-accent text-white font-semibold hover:brightness-110 transition-all">
              Deposit Now
            </Link>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 py-16 bg-surface/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get Started in 3 Simple Steps</h2>
          <p className="text-muted mb-12 max-w-2xl mx-auto">Three simple steps to get equipped, protected, and ready to trade.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Register', desc: 'Create your 360 Trading account. Fast, secure, and beginner-friendly.' },
              { step: '2', title: 'Fund Your Account', desc: 'Add money using UPI, IMPS, or net banking. Fast and reliable.' },
              { step: '3', title: 'Begin Trading', desc: 'Explore markets with powerful tools on our user-friendly platform.' },
            ].map((s) => (
              <div key={s.step} className="p-6 rounded-2xl border border-primary/15 bg-surface/80">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instruments */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Why Trade With 360 Trading</h2>
          <p className="text-muted text-center mb-12">Access global markets from a single powerful platform.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {instruments.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-5 rounded-xl border border-white/8 bg-surface/60 hover:border-primary/30 transition-colors">
                <Icon className="text-primary mb-3" size={24} />
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accounts */}
      <section className="px-4 py-16 bg-surface/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Trading Account</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {accounts.map((acc) => (
              <div
                key={acc.name}
                className={`p-5 rounded-xl border ${
                  acc.highlight ? 'border-primary bg-primary/5' : 'border-white/8 bg-surface/80'
                }`}
              >
                {acc.highlight && (
                  <span className="text-xs px-2 py-0.5 rounded bg-primary text-white font-medium">Most Popular</span>
                )}
                <p className="text-xs text-muted mt-2">{acc.tier}</p>
                <h3 className="text-xl font-bold mt-1">{acc.name}</h3>
                <p className="text-2xl font-bold text-primary my-3">{acc.deposit}</p>
                <p className="text-xs text-muted">Min. Deposit</p>
                <div className="mt-4 space-y-1 text-sm">
                  <p>Spread: {acc.spread}</p>
                  <p>Commission: {acc.commission}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by Traders Worldwide</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div key={t.name} className="p-5 rounded-xl border border-white/8 bg-surface/60">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-sm text-muted mb-4">&ldquo;{t.text}&rdquo;</p>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 py-16 bg-surface/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-white/8 bg-surface/80 overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-medium flex items-center justify-between list-none">
                  {f.q}
                  <CheckCircle size={16} className="text-primary opacity-0 group-open:opacity-100 transition-opacity" />
                </summary>
                <p className="px-5 pb-4 text-sm text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="support" className="px-4 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl border border-primary/20 bg-surface/80">
            <MessageCircle className="text-primary mb-3" size={28} />
            <h3 className="font-semibold mb-2">WhatsApp Support</h3>
            <p className="text-sm text-muted mb-2">Get instant replies from our team.</p>
            <p className="text-xs text-primary">Avg. response: under 2 min</p>
          </div>
          <div className="p-6 rounded-xl border border-primary/20 bg-surface/80">
            <Mail className="text-primary mb-3" size={28} />
            <h3 className="font-semibold mb-2">Email Support</h3>
            <p className="text-sm text-muted mb-2">For detailed inquiries and account matters.</p>
            <p className="text-xs text-primary">Avg. response: under 24 hours</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Start Your Trading Journey Today
          </h2>
          <p className="text-muted mb-8">
            Join thousands worldwide who trust 360 Trading for lightning-fast execution and professional tools.
          </p>
          <div className="flex justify-center gap-8 mb-8 text-center">
            {[
              { val: '5+', label: 'Years' },
              { val: '50K+', label: 'Traders' },
              { val: '200+', label: 'Instruments' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-primary">{s.val}</p>
                <p className="text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <Link href="/register" className="inline-block px-8 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dim transition-colors">
            Join 360 Trading
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
