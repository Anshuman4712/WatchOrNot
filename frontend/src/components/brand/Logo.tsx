import { Link } from 'react-router'

import logoMark from '@/assets/brand/logo-mark.webp'
import { cn } from '@/lib/utils'

interface LogoMarkProps {
  className?: string
}

/** The director's-chair emblem, shown exactly as the source logo (never recoloured, filtered or rotated). */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <img
      src={logoMark}
      alt=""
      aria-hidden="true"
      width={482}
      height={482}
      decoding="async"
      className={cn('size-8 shrink-0 select-none', className)}
    />
  )
}

interface LogoProps {
  className?: string
  /** Hide the wordmark below the `sm` breakpoint. */
  compact?: boolean
  /** Render as a link to the homepage (default). */
  asLink?: boolean
}

/** Full brand lockup: emblem + "WatchOrNot" wordmark. */
export function Logo({ className, compact = false, asLink = true }: LogoProps) {
  const content = (
    <>
      {/* The bottom of the emblem is a cut-out, so its visible part sits high; nudge it down to line up with the wordmark. */}
      <LogoMark className="translate-y-0.5" />
      <span
        className={cn(
          'font-heading text-xl font-semibold tracking-tight text-foreground',
          compact && 'hidden sm:inline',
        )}
      >
        Watch<span className="text-brand-gradient">Or</span>Not
      </span>
    </>
  )

  const classes = cn('group/logo inline-flex items-center gap-2.5', className)

  if (!asLink) return <span className={classes}>{content}</span>

  return (
    <Link to="/" className={cn(classes, 'rounded-lg outline-offset-4')} aria-label="WatchOrNot home">
      {content}
    </Link>
  )
}
