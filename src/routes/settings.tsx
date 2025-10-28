import { createFileRoute } from '@tanstack/react-router'
import { Palette } from 'lucide-react'

import { ThemeToggle } from '@/components/theme-toggle'

export const Route = createFileRoute('/settings')({ component: Settings })

function Settings() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Palette className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Personalise your Fit Bot experience to match your workflow.
          </p>
        </div>
      </header>

      <section className="space-y-4 rounded-xl border border-border bg-background/60 p-6 shadow-sm backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium text-foreground">Theme</h2>
            <p className="text-sm text-muted-foreground">
              Switch between light and dark modes to suit your surroundings.
            </p>
          </div>
          <ThemeToggle />
        </div>
      </section>
    </section>
  )
}
