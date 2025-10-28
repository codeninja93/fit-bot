'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type AuthUser = {
  email: string
}

type AuthContextValue = {
  user: AuthUser | null
  isInitialized: boolean
  login: (credentials: { email: string; password: string }) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => void
}

const STORAGE_KEY = 'fit-bot-auth'

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return null
    }
    const parsed = JSON.parse(raw) as AuthUser | null
    if (parsed && typeof parsed.email === 'string') {
      return parsed
    }
  } catch {
    // Ignore parse errors, treat as no user
  }
  return null
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser())
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    setUser(readStoredUser())
    setIsInitialized(true)
  }, [])

  const persistUser = useCallback((nextUser: AuthUser | null) => {
    if (typeof window === 'undefined') {
      return
    }
    if (nextUser) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const login = useCallback(
    async ({ email }: { email: string; password: string }) => {
      await new Promise((resolve) => setTimeout(resolve, 250))
      const nextUser = { email }
      setUser(nextUser)
      persistUser(nextUser)
    },
    [persistUser],
  )

  const loginWithGoogle = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 250))
    const nextUser = { email: 'you@fit-bot.dev' }
    setUser(nextUser)
    persistUser(nextUser)
  }, [persistUser])

  const logout = useCallback(() => {
    setUser(null)
    persistUser(null)
  }, [persistUser])

  const value = useMemo(
    () => ({
      user,
      isInitialized,
      login,
      loginWithGoogle,
      logout,
    }),
    [isInitialized, login, loginWithGoogle, logout, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
