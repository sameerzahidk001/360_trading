'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Logo from '@/components/Logo'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const { register } = useAuth()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    register(name, mobile, email)
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <Logo size="lg" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white text-sm mb-2">Enter Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-3 rounded-lg bg-white text-body text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-white text-sm mb-2">Enter Your Mobile No</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter your mobile no"
              required
              className="w-full px-4 py-3 rounded-lg bg-white text-body text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-white text-sm mb-2">Enter Your Email ID</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email id"
              required
              className="w-full px-4 py-3 rounded-lg bg-white text-body text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary-dim transition-all"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-white text-sm mt-6">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold hover:text-primary transition-colors">
            Login
          </Link>
        </p>

        <p className="text-center text-muted text-xs mt-10">
          © 2026 360 Trading, All Copyright reserved.
        </p>
      </div>
    </div>
  )
}
