import { useState } from 'react'
import { Star } from 'lucide-react'
import { Link } from 'react-router'

import { posterSrcSet, tmdbImage } from '@/lib/tmdbImage'
import { cn } from '@/lib/utils'
import type { MovieSummary } from '@/types/movie'

import { PosterFallback } from './PosterFallback'

interface MovieCardProps {
  movie: MovieSummary
  className?: string
  /** Load eagerly for above-the-fold cards. */
  priority?: boolean
  /** Rendered width hint for picking the poster resolution. */
  sizes?: string
}

/** Rounded poster with title and "year • ★ rating" underneath. Links to the movie page. */
export function MovieCard({ movie, className, priority = false, sizes = '(min-width: 1024px) 190px, 160px' }: MovieCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showPoster = movie.posterUrl && !imageFailed

  return (
    <Link
      to={`/movies/${movie.id}`}
      className={cn('group/card block rounded-2xl outline-offset-4', className)}
      aria-label={`${movie.title}${movie.releaseYear ? ` (${movie.releaseYear})` : ''}`}
    >
      <div className="relative aspect-2/3 overflow-hidden rounded-2xl bg-surface-1 transition-all duration-500 ease-(--ease-cinematic) group-hover/card:-translate-y-1 group-hover/card:shadow-2xl group-hover/card:shadow-black/50">
        {showPoster ? (
          <img
            src={tmdbImage(movie.posterUrl!, 'w500')}
            srcSet={posterSrcSet(movie.posterUrl!)}
            sizes={sizes}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover transition-transform duration-700 ease-(--ease-cinematic) group-hover/card:scale-105"
          />
        ) : (
          <PosterFallback title={movie.title} />
        )}
      </div>

      <div className="mt-2.5 px-0.5">
        <h3 className="line-clamp-1 font-sans text-[0.95rem] font-medium text-foreground transition-colors group-hover/card:text-primary">
          {movie.title}
        </h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <span>{movie.releaseYear ?? 'TBA'}</span>
          <span aria-hidden="true">•</span>
          <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
          <span className="font-medium text-foreground/90">{movie.rating !== null ? movie.rating.toFixed(1) : 'NR'}</span>
        </p>
      </div>
    </Link>
  )
}
