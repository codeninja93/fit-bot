import { createFileRoute } from '@tanstack/react-router'
import { CalendarRange, TrendingDown, TrendingUp } from 'lucide-react'

export const Route = createFileRoute('/history')({ component: History })

const historySummary = [
  {
    label: 'Weekly trend',
    value: '+12%',
    icon: TrendingUp,
    description: 'Improved focus time compared to last week.',
  },
  {
    label: 'Monthly change',
    value: '-5%',
    icon: TrendingDown,
    description: 'Slight dip in sessions, consider shorter bursts.',
  },
]

function History() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CalendarRange className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">History</h1>
            <p className="text-muted-foreground">
              Review previous sessions to learn what keeps you in flow.
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {historySummary.map(({ label, value, icon: Icon, description }) => (
          <article
            key={label}
            className="rounded-xl border border-border bg-muted/30 p-5 shadow-sm backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
                <p className="text-xl font-semibold text-foreground">{value}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-border bg-background/60 p-6 text-center text-muted-foreground">
        Connect your calendar or wearable data to populate detailed history.
      </div>
    </section>
  )
}
