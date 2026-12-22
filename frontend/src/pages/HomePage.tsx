import { GenreTabsRow } from '@/components/home/GenreTabsRow'
import { HeroCarousel } from '@/components/home/HeroCarousel'
import { MovieRow } from '@/components/movie/MovieRow'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useDiscoverMovies, useMovieList } from '@/hooks/useMovies'

export function HomePage() {
  useDocumentTitle()

  const popular = useMovieList('popular')
  // Same query as Explore → Highest rated, so "See all" continues this row.
  const topRated = useDiscoverMovies({ sort: 'top_rated', page: 1 })
  const upcoming = useMovieList('upcoming')

  return (
    <div className="pb-10">
      <HeroCarousel />
      <GenreTabsRow />

      <MovieRow
        title="Popular"
        action={{ label: 'See all', to: '/explore?sort=popular' }}
        movies={popular.data?.results}
        isLoading={popular.isLoading}
        error={popular.error}
        onRetry={popular.retry}
      />
      <MovieRow
        title="Top rated"
        description="Highest-rated films with 2,000+ votes."
        action={{ label: 'See all', to: '/explore?sort=top_rated' }}
        movies={topRated.data?.results}
        isLoading={topRated.isLoading}
        error={topRated.error}
        onRetry={topRated.retry}
      />
      <MovieRow
        title="Coming soon"
        movies={upcoming.data?.results}
        isLoading={upcoming.isLoading}
        error={upcoming.error}
        onRetry={upcoming.retry}
      />
    </div>
  )
}
