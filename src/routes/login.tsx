import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

import { useAuth } from '@/components/auth-provider'

export const Route = createFileRoute('/login')({ component: Login })

function Login() {
  const { user, isInitialized } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isInitialized && user) {
      navigate({ to: '/', replace: true })
    }
  }, [isInitialized, navigate, user])

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16 text-center sm:py-24">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <span className="text-2xl font-semibold">FB</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Sign in to Fit Bot
      </h1>
      <p className="text-sm text-muted-foreground sm:text-base">
        Track daily focus, plan upcoming sessions, and keep your momentum. Use the bar below to log
        in with your account or continue with Google.
      </p>
      <p className="text-xs text-muted-foreground">
        Tip: this is a demo login, so any email will work. Your session is stored locally in the
        browser.
      </p>
    </section>
  )
}
