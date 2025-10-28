import { Link, useNavigate, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarCheck,
  History,
  Loader2,
  NotebookPen,
  Settings as SettingsIcon,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import { useAuth } from '@/components/auth-provider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const menuItems = [
  { to: '/', label: 'Today', icon: CalendarCheck },
  { to: '/plan', label: 'Plan', icon: NotebookPen },
  { to: '/history', label: 'History', icon: History },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
] as const

export function BottomNav() {
  const navigate = useNavigate()
  const location = useRouterState({
    select: (state) => state.location,
  })
  const pathname = location?.pathname ?? ''
  const { user, isInitialized, login, loginWithGoogle } = useAuth()

  const isLoginRoute = pathname === '/login'
  const showMenu = Boolean(user && !isLoginRoute)
  const showLogin = isLoginRoute && !user
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isInitialized) {
      return
    }
    if (!user && !isLoginRoute) {
      navigate({ to: '/login', replace: true })
    }
    if (user && isLoginRoute) {
      navigate({ to: '/', replace: true })
    }
  }, [isInitialized, isLoginRoute, navigate, user])

  const containerClass = useMemo(
    () =>
      cn(
        'pointer-events-auto',
        showMenu
          ? 'inline-flex max-w-xl items-center justify-center gap-4 sm:gap-2 rounded-full border border-border bg-background/95 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur supports-[backdrop-filter]:bg-background/80'
          : 'max-w-xl rounded-3xl border border-border bg-background/95 px-5 py-5 shadow-2xl shadow-black/20 backdrop-blur supports-[backdrop-filter]:bg-background/85',
      ),
    [showMenu],
  )

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('Please enter an email and password to continue.')
      return
    }
    try {
      setIsSubmitting(true)
      await login({ email: email.trim(), password })
      setEmail('')
      setPassword('')
      navigate({ to: '/', replace: true })
    } catch {
      setError('We ran into an issue logging you in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      setError(null)
      setIsSubmitting(true)
      await loginWithGoogle()
      navigate({ to: '/', replace: true })
    } catch {
      setError('Google sign-in was interrupted. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isInitialized) {
    return null
  }

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4"
    >
      <AnimatePresence mode="wait" initial={false}>
        {showMenu ? (
          <motion.div
            key="menu"
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={containerClass}
          >
            {menuItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4 sm:text-sm"
                activeProps={{
                  className:
                    'flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4 sm:text-sm',
                }}
                aria-label={label}
              >
                <Icon className="h-7 w-10 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </motion.div>
        ) : showLogin ? (
          <motion.form
            key="login"
            layout
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={cn(containerClass, 'flex flex-col gap-3 text-left sm:gap-4')}
          >
            <div className="flex flex-col gap-1 text-center">
              <p className="text-sm text-muted-foreground">
                Sign in to unlock your personalized Fit Bot dashboard.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <label className="text-xs font-medium text-foreground">
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (error) {
                        setError(null)
                      }
                    }}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="Your email address"
                    required
                  />
                </label>
                <label className="text-xs font-medium text-foreground">
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      if (error) {
                        setError(null)
                      }
                    }}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="Your password"
                    required
                  />
                </label>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pt-1">
                  <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Signing in...
                      </span>
                    ) : (
                      'Log in'
                    )}
                  </Button>
                </div>
              </div>
              <hr className="my-2 border-t border-border" />
              <div className="flex flex-col items-center">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full!"
                  onClick={handleGoogleLogin}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Please wait...
                    </span>
                  ) : (
                    'Continue with Google'
                  )}
                </Button>
              </div>
              {error ? <p className="text-xs text-destructive">{error}</p> : null}
            </div>
          </motion.form>
        ) : null}
      </AnimatePresence>
    </nav>
  )
}
