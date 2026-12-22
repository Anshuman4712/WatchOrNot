import { LogoMark } from '@/components/brand/Logo'
import { cn } from '@/lib/utils'

interface PosterFallbackProps {
  title?: string
  className?: string
}

/** Placeholder shown when a movie has no poster image or it fails to load. */
export function PosterFallback({ title, className }: PosterFallbackProps) {
  return (
    <div
      className={cn(
        'flex size-full flex-col items-center justify-center gap-3 bg-linear-to-b from-surface-3 to-surface-1 p-4 text-center',
        className,
      )}
    >
      <LogoMark className="size-10" />
      {title && <span className="line-clamp-3 text-xs font-medium text-muted-foreground">{title}</span>}
    </div>
  )
}
