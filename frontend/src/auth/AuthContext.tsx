import { createContext, useContext, useMemo, useState } from 'react'
import { authApi } from '../lib/api'
import type { UserProfile } from '../types'

type AuthContextValue = {
  user: UserProfile | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, displayName: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem('promptvault_token'))
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('promptvault_user')
    return stored ? (JSON.parse(stored) as UserProfile) : null
  })

  const persistSession = (nextToken: string, nextUser: UserProfile) => {
    localStorage.setItem('promptvault_token', nextToken)
    localStorage.setItem('promptvault_user', JSON.stringify(nextUser))
    setToken(nextToken)
    setUser(nextUser)
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      async login(email, password) {
        const response = await authApi.login({ email, password })
        persistSession(response.token, response.user)
      },
      async register(email, displayName, password) {
        const response = await authApi.register({ email, displayName, password })
        persistSession(response.token, response.user)
      },
      logout() {
        localStorage.removeItem('promptvault_token')
        localStorage.removeItem('promptvault_user')
        setToken(null)
        setUser(null)
      },
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
