import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { ErrorState } from '@/components/common/ErrorState'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { MovieSummary } from '@/types/movie'

import { MovieCard } from './MovieCard'
import { MovieCardSkeleton } from './MovieCardSkeleton'

interface MovieRowProps {
  title: string
  /** Replaces the default section header (e.g. with genre tabs). */
  header?: ReactNode
  description?: string
  action?: { label: string; to: string }
  /** Extra controls in the header (e.g. a Today / This week toggle). */
  aside?: ReactNode
  movies?: MovieSummary[]
  isLoading: boolean
  error: string | null
  onRetry: () => void
  /** Load the first posters eagerly (rows near the top of the page). */
  priority?: boolean
  className?: string
}

const itemClasses = 'w-36 shrink-0 snap-start sm:w-40 lg:w-[11.5rem]'

/** Horizontally scrolling row of movie posters with arrow controls. */
export function MovieRow({
  title,
  header: customHeader,
  description,
  action,
  aside,
  movies,
  isLoading,
  error,
  onRetry,
  priority = false,
  className,
}: MovieRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  const scrollByPage = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  // Re-check the arrows when the row resizes or its posters arrive.
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateEdges, movies])

  const header = customHeader ?? (
    <SectionHeader title={title} description={description} action={action} aside={aside} />
  )

  let content: ReactNode
  if (error) {
    content = <ErrorState message={error} onRetry={onRetry} className="py-8" />
  } else if (!isLoading && movies?.length === 0) {
    content = <p className="py-10 text-center text-sm text-muted-foreground">No movies to show right now.</p>
  } else {
    content = (
      <div className="group/row relative">
        <div
          ref={scrollerRef}
          onScroll={updateEdges}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-4 scrollbar-thin sm:-mx-6 sm:scroll-px-6 sm:px-6"
          aria-busy={isLoading}
        >
          {isLoading || !movies
            ? Array.from({ length: 8 }, (_, i) => <MovieCardSkeleton key={i} className={itemClasses} />)
            : movies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} priority={priority && index < 6} className={itemClasses} />
              ))}
        </div>

        {!isLoading && movies && (
          <>
            <ScrollButton direction={-1} hidden={edges.start} onClick={() => scrollByPage(-1)} />
            <ScrollButton direction={1} hidden={edges.end} onClick={() => scrollByPage(1)} />
          </>
        )}
      </div>
    )
  }

  return (
    <section className={cn('container-page py-6 sm:py-8', className)} aria-label={title}>
      {header}
      {content}
    </section>
  )
}

function ScrollButton({ direction, hidden, onClick }: { direction: 1 | -1; hidden: boolean; onClick: () => void }) {
  const Icon = direction === 1 ? ChevronRight : ChevronLeft
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      onClick={onClick}
      tabIndex={-1}
      aria-hidden="true"
      className={cn(
        'absolute top-[calc(50%-2rem)] z-10 hidden -translate-y-1/2 rounded-full bg-background/80 shadow-lg backdrop-blur-md transition-opacity md:inline-flex',
        direction === 1 ? '-right-4' : '-left-4',
        'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100',
        hidden && 'pointer-events-none group-hover/row:opacity-0',
      )}
    >
      <Icon />
    </Button>
  )
}
