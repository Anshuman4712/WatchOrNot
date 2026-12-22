import { type FormEvent, type ReactNode, useId, useState } from 'react'
import { Search } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'

import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  className?: string
  autoFocus?: boolean
  onSubmitted?: () => void
  /** Content inside the right edge of the field (e.g. a filters button). */
  trailing?: ReactNode
}

/** Movie search field. Submits to /search?q=… (results arrive in Stage 4). */
export function SearchBar({ className, autoFocus, onSubmitted, trailing }: SearchBarProps) {
  const id = useId()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const urlQuery = params.get('q') ?? ''
  const [query, setQuery] = useState(urlQuery)
  const [syncedQuery, setSyncedQuery] = useState(urlQuery)

  // Keep the field in sync when the URL query changes (e.g. back button).
  if (urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery)
    setQuery(urlQuery)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    onSubmitted?.()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        Search movies
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search movies…"
        autoComplete="off"
        autoFocus={autoFocus}
        maxLength={100}
        className={cn(
          'h-11 rounded-xl border-transparent bg-surface-1 pl-10 text-[0.95rem] transition-colors focus-visible:bg-surface-2',
          trailing && 'pr-14',
        )}
      />
      {trailing && <div className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</div>}
    </form>
  )
}
