import { Link } from '@tanstack/react-router'
import { CalendarCheck, History, NotebookPen, Settings as SettingsIcon } from 'lucide-react'

const items = [
  { to: '/', label: 'Today', icon: CalendarCheck },
  { to: '/plan', label: 'Plan', icon: NotebookPen },
  { to: '/history', label: 'History', icon: History },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
] as const

export function BottomNav() {
  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center"
    >
      <div className="pointer-events-auto flex items-center gap-4 sm:gap-2 rounded-full border border-border bg-background/95 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        {items.map(({ to, label, icon: Icon }) => (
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
            <Icon className="size-6 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
