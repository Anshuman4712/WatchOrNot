import { Link } from 'react-router'

import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { Genre } from '@/types/movie'

const chipClasses =
  'inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

interface GenreChipsProps {
  genres?: Genre[]
  isLoading?: boolean
  /** Highlighted genre, if any. */
  activeId?: number
  /** Builds the link for a genre (null = "All genres"). */
  hrefFor: (genre: Genre | null) => string
  /** Show an "All" chip first. */
  showAll?: boolean
  size?: 'sm' | 'md'
  className?: string
}

/** Wrapping (or scrolling) list of genre pills that link to filtered results. */
export function GenreChips({
  genres,
  isLoading,
  activeId,
  hrefFor,
  showAll = false,
  size = 'md',
  className,
}: GenreChipsProps) {
  if (isLoading || !genres) {
    return (
      <div className={cn('flex flex-wrap gap-2', className)} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-full bg-surface-2" />
        ))}
      </div>
    )
  }

  const chip = (key: string | number, label: string, to: string, active: boolean) => (
    <Link
      key={key}
      to={to}
      aria-current={active ? 'true' : undefined}
      className={cn(
        chipClasses,
        size === 'sm' && 'h-8 px-3 text-xs',
        active
          ? 'border-transparent bg-metal text-primary-foreground'
          : 'border-border bg-surface-1 text-muted-foreground hover:border-primary/40 hover:text-foreground',
      )}
    >
      {label}
    </Link>
  )

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {showAll && chip('all', 'All genres', hrefFor(null), activeId === undefined)}
      {genres.map((genre) => chip(genre.id, genre.name, hrefFor(genre), genre.id === activeId))}
    </div>
  )
}
