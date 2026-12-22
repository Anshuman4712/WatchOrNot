import { useMemo, useState, useSyncExternalStore } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router'

import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { useFeaturedMovies, useGenres } from '@/hooks/useMovies'
import { backdropSrcSet, posterSrcSet, tmdbImage } from '@/lib/tmdbImage'
import { cn } from '@/lib/utils'
import type { MovieSummary } from '@/types/movie'

/** How long each slide stays before sliding to the next one. */
const SLIDE_MS = 3000
/** Duration of the slide-in / slide-out movement. */
const TRANSITION_MS = 800

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches)

// Same shape as the images, so nothing is cropped: poster (2:3) on phones, backdrop (16:9) from `sm` up.
const cardShape = 'aspect-2/3 sm:aspect-video'

const chipClasses =
  'inline-flex h-7 items-center gap-1 rounded-full bg-black/45 px-3 text-xs font-medium text-white ring-1 ring-white/10 backdrop-blur-md'

/**
 * Hero card that slides through today's top 5 trending movies every 3 seconds.
 * The API refreshes the list every 24 hours.
 *
 * Slides sit side by side on a track that moves left. A copy of the first
 * slide is appended, so the last → first step also slides forward; once it
 * lands, the track jumps back to the real first slide without animation.
 */
export function HeroCarousel() {
  const featured = useFeaturedMovies()
  const genres = useGenres()
  const reducedMotion = usePrefersReducedMotion()
  const [position, setPosition] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)

  const movies = featured.data ?? []
  const count = movies.length
  const genreNames = useMemo(() => new Map(genres.data?.map((g) => [g.id, g.name])), [genres.data])

  if (featured.isLoading) {
    return (
      <section className="container-page pt-4 lg:pt-8" aria-busy="true">
        <Skeleton className={cn(cardShape, 'w-full rounded-3xl bg-surface-1')} />
      </section>
    )
  }

  if (featured.error || count === 0) {
    return (
      <section className="container-page pt-4 lg:pt-8">
        <ErrorState
          title="Featured movies unavailable"
          message={featured.error ?? 'There are no featured movies right now.'}
          onRetry={featured.retry}
        />
      </section>
    )
  }

  const active = position % count
  const slides = count > 1 ? [...movies, movies[0]] : movies

  const goTo = (target: number) => {
    setAnimate(true)
    setPosition(target)
  }

  const handleTransitionEnd = () => {
    if (position === count) {
      // Landed on the copy of the first slide: snap back to the real one.
      setAnimate(false)
      setPosition(0)
    }
  }

  return (
    <section className="container-page pt-4 lg:pt-8" aria-roledescription="carousel" aria-label="Trending today">
      <div
        className={cn('relative overflow-hidden rounded-3xl bg-surface-1 shadow-2xl shadow-black/50', cardShape)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          className="flex h-full"
          style={{
            transform: `translateX(-${position * 100}%)`,
            transition:
              animate && !reducedMotion ? `transform ${TRANSITION_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((movie, i) => (
            <Slide
              key={`${movie.id}-${i}`}
              movie={movie}
              rank={(i % count) + 1}
              genreNames={genreNames}
              isCurrent={i === position}
              priority={i === 0}
            />
          ))}
        </div>

        {/* Dots; the active one fills up over the slide's time, then the carousel moves on. */}
        {count > 1 && (
          <div
            className="absolute right-5 bottom-6 flex items-center gap-1.5 sm:right-7 sm:bottom-8"
            role="tablist"
            aria-label="Choose a featured movie"
          >
            {movies.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show ${m.title}`}
                onClick={() => goTo(i)}
                className={cn(
                  'relative h-1.5 overflow-hidden rounded-full bg-white/30 transition-all duration-500 outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  i === active ? 'w-8' : 'w-1.5 hover:bg-white/60',
                )}
              >
                {i === active && (
                  <span
                    key={i}
                    className="absolute inset-0 origin-left rounded-full bg-metal"
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            animation: `hero-progress ${SLIDE_MS}ms linear forwards`,
                            animationPlayState: paused ? 'paused' : 'running',
                          }
                    }
                    onAnimationEnd={() => goTo((position % count) + 1)}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

interface SlideProps {
  movie: MovieSummary
  rank: number
  genreNames: Map<number, string>
  /** Only the slide in view is reachable by keyboard and screen readers. */
  isCurrent: boolean
  priority: boolean
}

function Slide({ movie, rank, genreNames, isCurrent, priority }: SlideProps) {
  return (
    <div
      className="relative h-full w-full shrink-0"
      role="group"
      aria-roledescription="slide"
      aria-label={movie.title}
      aria-hidden={!isCurrent}
      inert={!isCurrent}
    >
      {movie.backdropUrl && (
        <picture>
          {/* Wide screens: full 16:9 backdrop in HD. */}
          <source
            media="(min-width: 640px)"
            srcSet={backdropSrcSet(movie.backdropUrl)}
            sizes="(min-width: 1024px) calc(100vw - 21rem), 100vw"
          />
          {/* Phones: the 2:3 poster fits the tall card exactly. */}
          <img
            src={movie.posterUrl ? tmdbImage(movie.posterUrl, 'w780') : tmdbImage(movie.backdropUrl, 'w1280')}
            srcSet={movie.posterUrl ? posterSrcSet(movie.posterUrl) : undefined}
            sizes="100vw"
            alt=""
            fetchPriority={priority ? 'high' : 'low'}
            className="absolute inset-0 size-full object-cover"
          />
        </picture>
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-black/35" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <span className={cn(chipClasses, 'bg-metal ring-0')}>#{rank} Trending</span>
          {movie.rating !== null && (
            <span className={chipClasses}>
              <Star className="size-3 fill-rating text-rating" aria-hidden="true" />
              {movie.rating.toFixed(1)}
            </span>
          )}
          {movie.genreIds.slice(0, 2).map((id) =>
            genreNames.get(id) ? (
              <span key={id} className={chipClasses}>
                {genreNames.get(id)}
              </span>
            ) : null,
          )}
          {movie.releaseYear && <span className={chipClasses}>{movie.releaseYear}</span>}
        </div>

        <Link
          to={`/movies/${movie.id}`}
          className="group/cta flex max-w-[calc(100%-7rem)] items-center gap-4 self-start rounded-2xl outline-offset-4"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors group-hover/cta:bg-metal sm:size-14">
            <ArrowUpRight className="size-5 sm:size-6" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-2xl leading-tight font-semibold text-white sm:text-4xl">
              {movie.title}
            </span>
            <span className="mt-1 block text-sm font-medium text-metal-light">View details</span>
          </span>
        </Link>
      </div>
    </div>
  )
}
