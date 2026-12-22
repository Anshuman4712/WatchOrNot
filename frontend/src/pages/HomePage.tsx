import { Clapperboard, RefreshCw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useBackendHealth } from '@/hooks/useBackendHealth'

/**
 * Stage 1 landing page: confirms the frontend toolchain works and that the
 * Django API is reachable. Replaced by the real homepage in Stage 3.
 */
export function HomePage() {
  const { state, retry } = useBackendHealth()

  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="flex items-center gap-3">
        <Clapperboard className="size-10" aria-hidden="true" />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">WatchOrNot</h1>
      </div>
      <p className="text-lg text-muted-foreground">Discover. Review. Discuss. Decide.</p>

      <section
        aria-live="polite"
        className="w-full rounded-xl border border-border bg-card p-6 text-left text-card-foreground"
      >
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Backend status
        </h2>

        {state.status === 'loading' && <p>Checking the API…</p>}

        {state.status === 'online' && (
          <p>
            <span className="mr-2 inline-block size-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Connected to <strong>{state.data.service}</strong> v{state.data.version}
          </p>
        )}

        {state.status === 'offline' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>
              <span className="mr-2 inline-block size-2.5 rounded-full bg-destructive" aria-hidden="true" />
              {state.error}. Is the Django server running?
            </p>
            <Button variant="outline" size="sm" onClick={retry}>
              <RefreshCw /> Retry
            </Button>
          </div>
        )}
      </section>
    </main>
  )
}
