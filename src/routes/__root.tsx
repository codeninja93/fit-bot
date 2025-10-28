import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'

import { AuthProvider } from '../components/auth-provider'
import { BottomNav } from '../components/bottom-nav'
import { ThemeProvider, themeStorageKey } from '../components/theme-provider'
import ConvexProvider from '../integrations/convex/provider'

import appCss from '../styles.css?url'

const themeInitScript = `
  ;(() => {
    const storageKey = ${JSON.stringify(themeStorageKey)};
    const classList = document.documentElement.classList;

    const apply = (theme) => {
      if (theme === 'dark') {
        classList.add('dark');
      } else {
        classList.remove('dark');
      }
      document.documentElement.setAttribute('data-theme', theme);
    };

    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored === 'dark' || stored === 'light') {
        apply(stored);
        return;
      }
    } catch {
      // Ignore storage access errors, fall through to system preference
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    apply(prefersDark ? 'dark' : 'light');
  })();
`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Fit Bot',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // This runs before hydration to avoid flashes of incorrect theme
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          <AuthProvider>
            <ConvexProvider>
              <div className="flex min-h-screen flex-col pb-24">
                <main className="flex-1">{children}</main>
              </div>
              <BottomNav />
            </ConvexProvider>
          </AuthProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center text-muted-foreground">
      <p className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wide">
        404
      </p>
      <h1 className="text-2xl font-semibold text-foreground">Page not found</h1>
      <p className="max-w-sm text-sm">
        We couldn&apos;t find the page you were looking for. Use the navigation bar below to get
        back on track.
      </p>
    </div>
  )
}
