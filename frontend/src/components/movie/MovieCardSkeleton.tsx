import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function MovieCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-3', className)} aria-hidden="true">
      <Skeleton className="aspect-2/3 w-full rounded-xl bg-surface-2" />
      <div className="space-y-1.5 px-0.5">
        <Skeleton className="h-4 w-4/5 bg-surface-2" />
        <Skeleton className="h-3 w-1/3 bg-surface-2" />
      </div>
    </div>
  )
}
