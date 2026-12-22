import { ChevronRight, Clapperboard } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useGenres } from '@/hooks/useMovies'
import { exploreUrl, filtersFromParams } from '@/lib/discover'
import { cn } from '@/lib/utils'

import { sidebarItemClasses } from './sidebarStyles'

/** "Genres" item in the sidebar. Opens a genre grid to the right and keeps other Explore filters. */
export function GenreMenu() {
  const genres = useGenres()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const current = pathname === '/explore' ? filtersFromParams(params) : null
  const active = current?.genre !== undefined

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={cn(sidebarItemClasses(active), 'w-full data-[state=open]:bg-surface-2')}>
          <Clapperboard className={cn('size-5', active && 'text-primary')} aria-hidden="true" />
          Genres
          <ChevronRight className="ml-auto size-4 opacity-60" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        sideOffset={12}
        className="w-[34rem] rounded-2xl border-border bg-surface-1 p-2"
      >
        <DropdownMenuLabel className="text-xs tracking-[0.15em] text-primary uppercase">Browse by genre</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {genres.error ? (
          <div className="flex items-center justify-between gap-3 px-2 py-3 text-sm text-muted-foreground">
            Genres unavailable
            <Button size="sm" variant="outline" onClick={genres.retry}>
              Retry
            </Button>
          </div>
        ) : !genres.data ? (
          <p className="px-2 py-3 text-sm text-muted-foreground">Loading genres…</p>
        ) : (
          <div className="grid grid-cols-3 gap-0.5">
            {genres.data.map((genre) => (
              <DropdownMenuItem key={genre.id} asChild>
                <Link
                  to={exploreUrl({ ...current, page: 1, genre: genre.id })}
                  className={cn('cursor-pointer', current?.genre === genre.id && 'bg-primary/15 text-primary')}
                >
                  {genre.name}
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
