import { X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'

import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { MovieGrid } from '@/components/movie/MovieGrid'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useDiscoverMovies, useGenres } from '@/hooks/useMovies'
import { exploreUrl, filtersFromParams, MAX_PAGE, sortOptions } from '@/lib/discover'
import type { DiscoverFilters } from '@/types/movie'

/**
 * Explore results. The filters themselves live in the navbar (Genres menu and
 * Filters popover) and are read from the URL here.
 */
export function ExplorePage() {
  useDocumentTitle('Explore movies')

  const [searchParams, setSearchParams] = useSearchParams()
  const filters = filtersFromParams(searchParams)
  const movies = useDiscoverMovies(filters)
  const genres = useGenres()

  const genreName = genres.data?.find((g) => g.id === filters.genre)?.name
  const totalPages = Math.min(movies.data?.totalPages ?? 0, MAX_PAGE)

  // Removable pills for each active filter.
  const pills: { label: string; without: Partial<DiscoverFilters> }[] = []
  if (filters.sort !== 'popular') {
    pills.push({ label: sortOptions.find((o) => o.value === filters.sort)!.label, without: { sort: 'popular' } })
  }
  if (filters.genre && genreName) pills.push({ label: genreName, without: { genre: undefined } })
  if (filters.year) pills.push({ label: String(filters.year), without: { year: undefined } })
  if (filters.minRating) pills.push({ label: `${filters.minRating}+ stars`, without: { minRating: undefined } })

  const setPage = (page: number) => {
    const next = new URLSearchParams(searchParams)
    if (page > 1) next.set('page', String(page))
    else next.delete('page')
    setSearchParams(next)
  }

  return (
    <>
      <PageHeader
        eyebrow="Explore"
        title={genreName ? `${genreName} movies` : 'Explore movies'}
        description="Use Genres and the filter button next to search to narrow things down."
      >
        {pills.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {pills.map((pill) => (
              <Link
                key={pill.label}
                to={exploreUrl({ ...filters, ...pill.without, page: 1 })}
                aria-label={`Remove filter: ${pill.label}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 pr-2.5 pl-3 text-sm text-foreground transition-colors hover:bg-primary/20"
              >
                {pill.label}
                <X className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </Link>
            ))}
            <Link to="/explore" className="ml-1 text-sm text-muted-foreground hover:text-primary">
              Clear all
            </Link>
          </div>
        )}
      </PageHeader>

      <section className="container-page space-y-10 py-10">
        <MovieGrid
          movies={movies.data?.results}
          isLoading={movies.isLoading}
          error={movies.error}
          onRetry={movies.retry}
          skeletonCount={18}
          emptyTitle="No movies match these filters"
          emptyDescription="Try another genre, a different year or a lower minimum rating."
        />

        {!movies.isLoading && !movies.error && (
          <Pagination page={filters.page} totalPages={totalPages} onPageChange={setPage} />
        )}
      </section>
    </>
  )
}
