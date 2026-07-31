'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { ArrowDownToLine, ArrowUpFromLine, CheckCircle, Clock } from 'lucide-react'
import DashboardHeader from '@/components/DashboardHeader'

const transactions = [
  { id: 1, type: 'deposit', amount: 25000, currency: 'INR', status: 'completed', date: '2026-07-28', method: 'UPI' },
  { id: 2, type: 'deposit', amount: 500, currency: 'USD', status: 'completed', date: '2026-07-25', method: 'Bank Transfer' },
  { id: 3, type: 'withdraw', amount: 10000, currency: 'INR', status: 'completed', date: '2026-07-20', method: 'IMPS' },
  { id: 4, type: 'deposit', amount: 1000, currency: 'USD', status: 'pending', date: '2026-07-31', method: 'Net Banking' },
]

interface PaymentFormProps {
  mode: 'deposit' | 'withdraw'
  title: string
}

export default function PaymentForm({ mode, title }: PaymentFormProps) {
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR')
  const [method, setMethod] = useState('UPI')
  const [submitted, setSubmitted] = useState(false)

  if (!user) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setAmount('')
  }

  const filteredTx = transactions.filter(
    (t) =>
      t.type === mode &&
      (t.method.toLowerCase().includes(search.toLowerCase()) ||
        t.currency.toLowerCase().includes(search.toLowerCase())),
  )

  return (
    <div>
      <DashboardHeader search={search} onSearchChange={setSearch} title={title} />

      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
          <p className="text-xs text-muted mb-1">Available Balance</p>
          <p className="text-2xl font-bold text-primary">
            ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-white/8 bg-surface-2">
          <p className="text-xs text-muted mb-1">Equity</p>
          <p className="text-xl font-bold">${user.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="p-4 rounded-xl border border-white/8 bg-surface-2">
          <p className="text-xs text-muted mb-1">Free Margin</p>
          <p className="text-xl font-bold">${user.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/8 bg-surface-2 p-5">
          <div className="flex items-center gap-2 mb-5">
            {mode === 'deposit' ? (
              <ArrowDownToLine size={20} className="text-primary" />
            ) : (
              <ArrowUpFromLine size={20} className="text-accent" />
            )}
            <h2 className="font-semibold capitalize">{mode} Funds</h2>
          </div>

          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle size={48} className="text-primary mx-auto mb-3" />
              <p className="font-semibold capitalize">{mode} request submitted!</p>
              <p className="text-sm text-muted mt-1">Processing time ~2 minutes</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-muted">Currency</label>
                <div className="flex gap-2 mt-1">
                  {(['INR', 'USD'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
                        currency === c
                          ? 'bg-primary/15 text-primary border border-primary/30'
                          : 'bg-white/5 text-muted'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-muted">Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={`Enter amount in ${currency}`}
                  required
                  min="100"
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface border border-white/10 text-sm outline-none focus:border-primary/40"
                />
              </div>
              {mode === 'deposit' && (
                <div>
                  <label className="text-xs text-muted">Payment Method</label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface border border-white/10 text-sm outline-none"
                  >
                    <option value="UPI">UPI</option>
                    <option value="IMPS">IMPS</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
              )}
              {mode === 'withdraw' && (
                <div>
                  <label className="text-xs text-muted">Withdraw To</label>
                  <select className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface border border-white/10 text-sm outline-none">
                    <option>Bank Account ****4521</option>
                    <option>UPI ID</option>
                    <option>IMPS</option>
                  </select>
                </div>
              )}
              <button
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold text-sm text-white ${
                  mode === 'deposit'
                    ? 'bg-primary hover:bg-primary-dim'
                    : 'bg-accent hover:brightness-110'
                }`}
              >
                {mode === 'deposit' ? 'Deposit Now' : 'Withdraw Now'}
              </button>
            </form>
          )}
        </div>

        <div className="rounded-xl border border-white/8 bg-surface-2 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/8 font-semibold text-sm capitalize">
            {mode} History
          </div>
          <div className="divide-y divide-white/5 max-h-96 overflow-y-auto">
            {filteredTx.length === 0 ? (
              <p className="p-4 text-sm text-muted">No {mode} history found.</p>
            ) : (
              filteredTx.map((t) => (
                <div key={t.id} className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium capitalize">{t.type}</p>
                    <p className="text-xs text-muted">{t.method} · {t.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      +{t.currency === 'INR' ? '₹' : '$'}{t.amount.toLocaleString()}
                    </p>
                    <p className={`text-xs flex items-center justify-end gap-1 ${
                      t.status === 'completed' ? 'text-emerald-400' : 'text-gold'
                    }`}>
                      {t.status === 'completed' ? <CheckCircle size={10} /> : <Clock size={10} />}
                      {t.status}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
