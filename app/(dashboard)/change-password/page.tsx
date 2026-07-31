'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardHeader from '@/components/DashboardHeader'
import { CheckCircle, Eye, EyeOff } from 'lucide-react'

export default function ChangePasswordPage() {
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  if (!user) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (next.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (next !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setDone(true)
    setCurrent('')
    setNext('')
    setConfirm('')
    setTimeout(() => setDone(false), 4000)
  }

  return (
    <div>
      <DashboardHeader search={search} onSearchChange={setSearch} title="Change Password" />

      <div className="max-w-md mx-auto">
        <div className="rounded-xl border border-white/8 bg-surface-2 p-6">
          <p className="text-sm text-muted mb-6">
            Update password for account <span className="text-white">{user.username}</span>
          </p>

          {done ? (
            <div className="text-center py-8">
              <CheckCircle size={48} className="text-primary mx-auto mb-3" />
              <p className="font-semibold">Password updated successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'Current Password', value: current, set: setCurrent },
                { label: 'New Password', value: next, set: setNext },
                { label: 'Confirm New Password', value: confirm, set: setConfirm },
              ].map((field) => (
                <div key={field.label}>
                  <label className="text-xs text-muted">{field.label}</label>
                  <div className="relative mt-1">
                    <input
                      type={show ? 'text' : 'password'}
                      value={field.value}
                      onChange={(e) => field.set(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 pr-10 rounded-lg bg-surface border border-white/10 text-sm outline-none focus:border-primary/40"
                    />
                    {field.label === 'Current Password' && (
                      <button
                        type="button"
                        onClick={() => setShow(!show)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                      >
                        {show ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {error && <p className="text-red-400 text-xs">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-dim"
              >
                Update Password
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
