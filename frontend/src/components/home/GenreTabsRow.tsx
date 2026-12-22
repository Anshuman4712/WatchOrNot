import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { SeeAllLink } from '@/components/common/SectionHeader'
import { MovieRow } from '@/components/movie/MovieRow'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useApiQuery } from '@/hooks/useApiQuery'
import { useGenres } from '@/hooks/useMovies'
import { exploreUrl } from '@/lib/discover'
import { cn } from '@/lib/utils'
import { discoverMovies, getMovieList } from '@/services/movies'

type Tab = 'trending' | number

/**
 * Pill tabs (Trending + every genre) that switch the poster row beneath them.
 */
export function GenreTabsRow() {
  const genres = useGenres()
  const [tab, setTab] = useState<Tab>('trending')
  const tabsRef = useRef<HTMLDivElement>(null)

  const movies = useApiQuery(`tab:${tab}`, (signal) =>
    tab === 'trending'
      ? getMovieList('trending', { window: 'week' }, signal)
      : discoverMovies({ sort: 'popular', genre: tab, page: 1 }, signal),
  )

  const scrollTabs = (direction: 1 | -1) =>
    tabsRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })

  const pill = (value: Tab, label: string) => {
    const active = tab === value
    return (
      <button
        key={String(value)}
        type="button"
        role="tab"
        aria-selected={active}
        onClick={() => setTab(value)}
        className={cn(
          'h-11 shrink-0 rounded-full px-5 text-[0.95rem] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          active ? 'bg-metal text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]' : 'bg-surface-1 text-foreground/85 hover:bg-surface-2',
        )}
      >
        {label}
      </button>
    )
  }

  const header = (
    <div className="mb-5 flex items-center gap-3">
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Browse by genre"
        className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {pill('trending', 'Trending')}
        {genres.data
          ? genres.data.map((g) => pill(g.id, g.name))
          : Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-11 w-24 shrink-0 rounded-full bg-surface-1" />)}
      </div>
      <div className="hidden shrink-0 gap-2 sm:flex">
        <Button variant="ghost" size="icon-lg" className="size-11 rounded-full bg-surface-1" onClick={() => scrollTabs(-1)} aria-label="Scroll genres left">
          <ChevronLeft />
        </Button>
        <Button variant="ghost" size="icon-lg" className="size-11 rounded-full bg-surface-1" onClick={() => scrollTabs(1)} aria-label="Scroll genres right">
          <ChevronRight />
        </Button>
      </div>
    </div>
  )

  const activeName = tab === 'trending' ? 'Trending' : genres.data?.find((g) => g.id === tab)?.name

  return (
    <MovieRow
      title={activeName ?? 'Movies'}
      header={
        <>
          {header}
          {tab !== 'trending' && (
            <div className="-mt-2 mb-3 flex justify-end">
              <SeeAllLink label={`All ${activeName ?? ''} movies`} to={exploreUrl({ genre: tab })} />
            </div>
          )}
        </>
      }
      movies={movies.data?.results}
      isLoading={movies.isLoading}
      error={movies.error}
      onRetry={movies.retry}
      priority
    />
  )
}
