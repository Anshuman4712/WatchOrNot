import { cn } from '@/lib/utils'

/** Shared look for every sidebar row (links, Genres, Filters). */
export function sidebarItemClasses(active: boolean) {
  return cn(
    'group/nav flex items-center gap-3.5 rounded-xl px-3 py-2.5 text-[0.95rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
    active ? 'bg-surface-2 text-foreground' : 'text-muted-foreground hover:bg-surface-2/60 hover:text-foreground',
  )
}
