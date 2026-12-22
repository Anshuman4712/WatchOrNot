import type { ReactNode } from 'react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { cn } from '@/lib/utils'
import type { MovieSummary } from '@/types/movie'

import { MovieCard } from './MovieCard'
import { MovieCardSkeleton } from './MovieCardSkeleton'

interface MovieGridProps {
  movies?: MovieSummary[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  /** Number of skeleton cards while loading. */
  skeletonCount?: number
  emptyTitle?: string
  emptyDescription?: ReactNode
  className?: string
}

const gridClasses = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'

/** Responsive poster grid that handles loading, error and empty states. */
export function MovieGrid({
  movies,
  isLoading = false,
  error,
  onRetry,
  skeletonCount = 12,
  emptyTitle = 'No movies found',
  emptyDescription = 'Try a different search or adjust your filters.',
  className,
}: MovieGridProps) {
  if (isLoading) {
    return (
      <div className={cn(gridClasses, className)} role="status" aria-label="Loading movies">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (error) return <ErrorState message={error} onRetry={onRetry} className={className} />

  if (!movies || movies.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} className={className} />
  }

  return (
    <div className={cn(gridClasses, className)}>
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          priority={index < 6}
          sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 18vw, (min-width: 768px) 23vw, (min-width: 640px) 31vw, 47vw"
        />
      ))}
    </div>
  )
}
