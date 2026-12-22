import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'

import { FilterSelect } from '@/components/explore/FilterSelect'
import { Button } from '@/components/ui/button'
import { useGenres } from '@/hooks/useMovies'
import { exploreUrl, filtersFromParams, ratingOptions, sortOptions, yearOptions } from '@/lib/discover'
import type { DiscoverSort } from '@/types/movie'

interface FiltersFormProps {
  /** Called after the filters are applied or cleared (e.g. to close a popover). */
  onDone?: () => void
}

/** Sort, genre, year and rating filters that open the Explore page. */
export function FiltersForm({ onDone }: FiltersFormProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const genres = useGenres()

  // Start from the current Explore filters when already on Explore.
  const initial = pathname === '/explore' ? filtersFromParams(params) : filtersFromParams(new URLSearchParams())
  const [sort, setSort] = useState<string>(initial.sort)
  const [genre, setGenre] = useState(initial.genre ? String(initial.genre) : '')
  const [year, setYear] = useState(initial.year ? String(initial.year) : '')
  const [rating, setRating] = useState(initial.minRating ? String(initial.minRating) : '')

  const genreOptions = [
    { value: '', label: 'All genres' },
    ...(genres.data ?? []).map((g) => ({ value: String(g.id), label: g.name })),
  ]

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate(
      exploreUrl({
        sort: sort as DiscoverSort,
        genre: genre ? Number(genre) : undefined,
        year: year ? Number(year) : undefined,
        minRating: rating ? Number(rating) : undefined,
      }),
    )
    onDone?.()
  }

  function reset() {
    setSort('popular')
    setGenre('')
    setYear('')
    setRating('')
  }

  return (
    <form onSubmit={apply} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <FilterSelect label="Sort by" value={sort} options={sortOptions} onChange={setSort} className="col-span-2" />
        <FilterSelect label="Genre" value={genre} options={genreOptions} onChange={setGenre} className="col-span-2" />
        <FilterSelect label="Release year" value={year} options={yearOptions} onChange={setYear} />
        <FilterSelect label="Rating" value={rating} options={ratingOptions} onChange={setRating} />
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="ghost" className="h-10 flex-1" onClick={reset}>
          Reset
        </Button>
        <Button type="submit" className="h-10 flex-1">
          Show movies
        </Button>
      </div>
    </form>
  )
}
