'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardHeader from '@/components/DashboardHeader'
import { User, Mail, Phone, Shield, CreditCard } from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()
  const [search, setSearch] = useState('')

  if (!user) return null

  return (
    <div>
      <DashboardHeader search={search} onSearchChange={setSearch} title="My Profile" />

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 p-6 rounded-xl border border-primary/20 bg-surface-2 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
            <User size={36} className="text-white" />
          </div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-muted">Account ID: {user.username}</p>
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-medium">
            <Shield size={12} />
            Verified Account
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-xl border border-white/8 bg-surface-2">
            <h3 className="font-semibold mb-4">Account Details</h3>
            <div className="space-y-4">
              {[
                { icon: User, label: 'Full Name', value: user.name },
                { icon: Mail, label: 'Email', value: user.email },
                { icon: Phone, label: 'Mobile', value: user.mobile },
                { icon: CreditCard, label: 'Account ID', value: user.username },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Balance', value: `$${user.balance.toLocaleString()}` },
              { label: 'Equity', value: `$${user.equity.toLocaleString()}` },
              { label: 'Account Type', value: 'Pro' },
              { label: 'Leverage', value: '1:500' },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-surface border border-white/8">
                <p className="text-xs text-muted">{item.label}</p>
                <p className="text-sm font-bold mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
