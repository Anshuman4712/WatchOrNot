/** Movie shape used by cards, rows and grids, filled from real TMDB data. */
export interface MovieSummary {
  id: number
  title: string
  overview: string
  /** Full poster image URL, or null when the movie has no poster. */
  posterUrl: string | null
  /** Full backdrop image URL, or null when the movie has no backdrop. */
  backdropUrl: string | null
  /** ISO date (YYYY-MM-DD), or null when unknown. */
  releaseDate: string | null
  /** Four-digit release year, or null when unknown. */
  releaseYear: number | null
  /** Average rating out of 10, or null when there are no ratings. */
  rating: number | null
  voteCount: number
  genreIds: number[]
}

export interface MoviePage {
  page: number
  totalPages: number
  totalResults: number
  results: MovieSummary[]
}

export interface Genre {
  id: number
  name: string
}

export type MovieListName = 'trending' | 'popular' | 'upcoming'

export type TrendingWindow = 'day' | 'week'

export type DiscoverSort = 'popular' | 'top_rated' | 'newest' | 'oldest'

export interface DiscoverFilters {
  sort: DiscoverSort
  genre?: number
  year?: number
  /** Minimum average rating (1–9). */
  minRating?: number
  page: number
}
