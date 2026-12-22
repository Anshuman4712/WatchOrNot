import type { DiscoverFilters, DiscoverSort } from '@/types/movie'

/** Shared Explore filter options, used by the navbar filters and the Explore page. */
export const sortOptions: { value: DiscoverSort; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'top_rated', label: 'Highest rated' },
  { value: 'newest', label: 'Newest releases' },
  { value: 'oldest', label: 'Oldest first' },
]

export const ratingOptions = [
  { value: '', label: 'Any rating' },
  ...[9, 8, 7, 6, 5].map((n) => ({ value: String(n), label: `${n}+ stars` })),
]

const CURRENT_YEAR = new Date().getFullYear()

export const yearOptions = [
  { value: '', label: 'Any year' },
  ...Array.from({ length: CURRENT_YEAR + 2 - 1920 }, (_, i) => String(CURRENT_YEAR + 1 - i)).map((y) => ({
    value: y,
    label: y,
  })),
]

export const MAX_PAGE = 500

function intParam(params: URLSearchParams, name: string, min: number, max: number): number | undefined {
  const value = Number(params.get(name))
  return Number.isInteger(value) && value >= min && value <= max ? value : undefined
}

/** Explore filters live in the URL so results can be shared and restored with Back. */
export function filtersFromParams(params: URLSearchParams): DiscoverFilters {
  const sort = params.get('sort')
  return {
    sort: sortOptions.some((o) => o.value === sort) ? (sort as DiscoverSort) : 'popular',
    genre: intParam(params, 'genre', 1, Number.MAX_SAFE_INTEGER),
    year: intParam(params, 'year', 1900, CURRENT_YEAR + 5),
    minRating: intParam(params, 'min_rating', 1, 9),
    page: intParam(params, 'page', 1, MAX_PAGE) ?? 1,
  }
}

/** Explore URL for a set of filters (defaults and page 1 are left out). */
export function exploreUrl(filters: Partial<DiscoverFilters>): string {
  const params = new URLSearchParams()
  if (filters.sort && filters.sort !== 'popular') params.set('sort', filters.sort)
  if (filters.genre) params.set('genre', String(filters.genre))
  if (filters.year) params.set('year', String(filters.year))
  if (filters.minRating) params.set('min_rating', String(filters.minRating))
  if (filters.page && filters.page > 1) params.set('page', String(filters.page))
  const query = params.toString()
  return query ? `/explore?${query}` : '/explore'
}
