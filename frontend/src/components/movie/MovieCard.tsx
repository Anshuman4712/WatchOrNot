import { useState } from 'react'
import { Link } from 'react-router'

import { cn } from '@/lib/utils'
import type { MovieSummary } from '@/types/movie'

import { PosterFallback } from './PosterFallback'
import { RatingBadge } from './RatingBadge'

interface MovieCardProps {
  movie: MovieSummary
  className?: string
  /** Load eagerly for above-the-fold cards. */
  priority?: boolean
}

/** Poster card with hover lift, rating and title. Links to the movie page. */
export function MovieCard({ movie, className, priority = false }: MovieCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showPoster = movie.posterUrl && !imageFailed

  return (
    <Link
      to={`/movies/${movie.id}`}
      className={cn('group/card block rounded-xl outline-offset-4', className)}
      aria-label={`${movie.title}${movie.releaseYear ? ` (${movie.releaseYear})` : ''}`}
    >
      <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface-2 ring-1 ring-border transition-all duration-500 ease-(--ease-cinematic) group-hover/card:-translate-y-1 group-hover/card:shadow-2xl group-hover/card:shadow-brand-orange/15 group-hover/card:ring-primary/40">
        {showPoster ? (
          <img
            src={movie.posterUrl!}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover transition-transform duration-700 ease-(--ease-cinematic) group-hover/card:scale-105"
          />
        ) : (
          <PosterFallback title={movie.title} />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0 opacity-60 transition-opacity duration-500 group-hover/card:opacity-100"
          aria-hidden="true"
        />
        <RatingBadge value={movie.rating} className="absolute top-2 left-2" />
      </div>

      <div className="mt-3 space-y-0.5 px-0.5">
        <h3 className="line-clamp-1 font-sans text-sm font-medium text-foreground transition-colors group-hover/card:text-primary">
          {movie.title}
        </h3>
        <p className="text-xs text-muted-foreground">{movie.releaseYear ?? 'Release date unknown'}</p>
      </div>
    </Link>
  )
}
