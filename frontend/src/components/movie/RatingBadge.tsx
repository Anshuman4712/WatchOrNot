import { Star } from 'lucide-react'

import { cn } from '@/lib/utils'

interface RatingBadgeProps {
  /** Rating out of 10. `null` renders "No rating". */
  value: number | null
  size?: 'sm' | 'md'
  className?: string
}

/** Star + score out of 10, e.g. ★ 8.4. */
export function RatingBadge({ value, size = 'sm', className }: RatingBadgeProps) {
  const hasValue = value !== null && Number.isFinite(value)
  const clamped = hasValue ? Math.min(10, Math.max(0, value)) : null

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-black/65 font-semibold text-white ring-1 ring-white/10 backdrop-blur-md',
        size === 'sm' ? 'h-6 px-2 text-xs' : 'h-8 px-3 text-sm',
        className,
      )}
      aria-label={clamped === null ? 'No rating yet' : `Rated ${clamped.toFixed(1)} out of 10`}
    >
      <Star
        className={cn('fill-rating text-rating', size === 'sm' ? 'size-3' : 'size-4')}
        aria-hidden="true"
      />
      {clamped === null ? 'NR' : clamped.toFixed(1)}
    </span>
  )
}
