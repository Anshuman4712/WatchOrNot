import { useState } from 'react'
import { ChevronRight, SlidersHorizontal } from 'lucide-react'
import { useLocation, useSearchParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { filtersFromParams } from '@/lib/discover'
import { cn } from '@/lib/utils'

import { FiltersForm } from './FiltersForm'
import { sidebarItemClasses } from './sidebarStyles'

interface FiltersMenuProps {
  /** `sidebar`: full-width item opening to the right. `icon`: small button inside the search field. */
  variant?: 'sidebar' | 'icon'
}

/** Opens the Explore filters form in a popover. Shows how many filters are active on Explore. */
export function FiltersMenu({ variant = 'sidebar' }: FiltersMenuProps) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [params] = useSearchParams()

  let activeCount = 0
  if (pathname === '/explore') {
    const f = filtersFromParams(params)
    activeCount = [f.sort !== 'popular', f.genre, f.year, f.minRating].filter(Boolean).length
  }

  const badge = activeCount > 0 && (
    <span
      className={cn(
        'flex items-center justify-center rounded-full bg-metal font-semibold text-primary-foreground',
        variant === 'sidebar' ? 'size-5 text-[0.7rem]' : 'absolute -top-0.5 -right-0.5 size-4 text-[0.6rem]',
      )}
    >
      {activeCount}
    </span>
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {variant === 'sidebar' ? (
          <button type="button" className={cn(sidebarItemClasses(activeCount > 0), 'w-full data-[state=open]:bg-surface-2')}>
            <SlidersHorizontal className={cn('size-5', activeCount > 0 && 'text-primary')} aria-hidden="true" />
            Filters
            <span className="ml-auto flex items-center gap-2">
              {badge}
              <ChevronRight className="size-4 opacity-60" aria-hidden="true" />
            </span>
          </button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label={activeCount ? `Filters (${activeCount} active)` : 'Filters'}
            className="relative rounded-lg text-muted-foreground hover:text-foreground"
          >
            <SlidersHorizontal className="size-4.5" />
            {badge}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent
        side={variant === 'sidebar' ? 'right' : 'bottom'}
        align={variant === 'sidebar' ? 'start' : 'end'}
        sideOffset={12}
        className="w-80 rounded-2xl border-border bg-surface-1 p-4"
      >
        <p className="mb-4 font-heading text-base font-semibold">Filter movies</p>
        {/* Remount on open so the form starts from the current URL. */}
        {open && <FiltersForm onDone={() => setOpen(false)} />}
      </PopoverContent>
    </Popover>
  )
}
