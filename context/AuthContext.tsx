'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

export interface User {
  id: string
  name: string
  email: string
  mobile: string
  username: string
  balance: number
  equity: number
  margin: number
  freeMargin: number
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => boolean
  register: (name: string, mobile: string, email: string) => boolean
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  '1806854': {
    password: 'demo123',
    user: {
      id: '1806854',
      name: 'Hitesh Joshi',
      email: 'h.joshi@360trading.com',
      mobile: '+91 9876543210',
      username: '1806854',
      balance: 125000,
      equity: 128450.75,
      margin: 2450,
      freeMargin: 126000.75,
    },
  },
}

function loadUser(): User | null {
  if (typeof window === 'undefined') return null
  try {
    const stored = localStorage.getItem('360trading_user')
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setUser(loadUser())
    setIsLoading(false)
  }, [])

  const login = useCallback((username: string, password: string) => {
    const demo = DEMO_USERS[username]
    if (demo && demo.password === password) {
      setUser(demo.user)
      localStorage.setItem('360trading_user', JSON.stringify(demo.user))
      return true
    }
    const registered = localStorage.getItem(`360trading_reg_${username}`)
    if (registered) {
      const data = JSON.parse(registered)
      if (data.password === password) {
        setUser(data.user)
        localStorage.setItem('360trading_user', JSON.stringify(data.user))
        return true
      }
    }
    return false
  }, [])

  const register = useCallback((name: string, mobile: string, email: string) => {
    const username = mobile.replace(/\D/g, '').slice(-7)
    const newUser: User = {
      id: username,
      name,
      email,
      mobile,
      username,
      balance: 10000,
      equity: 10000,
      margin: 0,
      freeMargin: 10000,
    }
    localStorage.setItem(`360trading_reg_${username}`, JSON.stringify({
      password: 'demo123',
      user: newUser,
    }))
    setUser(newUser)
    localStorage.setItem('360trading_user', JSON.stringify(newUser))
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('360trading_user')
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
