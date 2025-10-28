import { createFileRoute } from '@tanstack/react-router'
import { ClipboardList, Target } from 'lucide-react'

export const Route = createFileRoute('/plan')({ component: Plan })

const priorities = [
  {
    title: 'Morning focus block',
    detail: 'Deep work on the Fit Bot onboarding flow.',
    icon: Target,
    time: '09:00 – 11:00',
  },
  {
    title: 'Movement break',
    detail: '30 minute run or mobility session.',
    icon: ClipboardList,
    time: '12:30 – 13:00',
  },
]

function Plan() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ClipboardList className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Plan</h1>
          <p className="text-muted-foreground">
            Outline your upcoming sessions and keep the day structured.
          </p>
        </div>
      </header>

      <div className="space-y-4">
        {priorities.map(({ title, detail, icon: Icon, time }) => (
          <article
            key={title}
            className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 p-5 shadow-sm backdrop-blur-sm"
          >
            <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-medium text-foreground">{title}</h2>
                <span className="rounded-full border border-border bg-background/80 px-2 py-1 text-xs text-muted-foreground">
                  {time}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-border bg-background/60 p-6 text-center text-muted-foreground">
        Sync your calendar to bring in upcoming meetings and workouts automatically.
      </div>
    </section>
  )
}
