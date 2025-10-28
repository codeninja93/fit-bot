import { createFileRoute } from '@tanstack/react-router'
import { Activity, Brain, Flame } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Today })

function Today() {
  const quickStats = [
    { label: 'Focus minutes', value: 42, icon: Brain },
    { label: 'Sessions completed', value: 3, icon: Activity },
    { label: 'Streak', value: 5, icon: Flame },
  ]

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Today</h1>
        <p className="mt-2 text-muted-foreground">
          Keep an eye on your focus sessions and daily momentum.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {quickStats.map(({ label, value, icon: Icon }) => (
          <article
            key={label}
            className="rounded-xl border border-border bg-muted/30 p-4 shadow-sm backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-lg font-semibold text-foreground">{value}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-border bg-background/60 p-6 text-center text-muted-foreground">
        Connect your workout or productivity data to see richer insights here.
      </div>
    </section>
  )
}
