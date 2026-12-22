import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  description?: string
  /** Optional "See all" style link. */
  action?: { label: string; to: string }
  /** Custom content on the right, shown before `action`. */
  aside?: ReactNode
  className?: string
}

/** Heading row for content sections (e.g. "Popular"). */
export function SectionHeader({ title, description, action, aside, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-4 flex items-end justify-between gap-4', className)}>
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {(aside || action) && (
        <div className="flex shrink-0 items-center gap-3">
          {aside}
          {action && <SeeAllLink {...action} />}
        </div>
      )}
    </div>
  )
}

/** Small "See all ›" link used in section headers. */
export function SeeAllLink({ label, to }: { label: string; to: string }) {
  return (
    <Link
      to={to}
      className="group/see inline-flex shrink-0 items-center gap-0.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
      <ChevronRight className="size-4 transition-transform group-hover/see:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}
