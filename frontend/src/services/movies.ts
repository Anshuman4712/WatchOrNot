import type {
  DiscoverFilters,
  Genre,
  MovieListName,
  MoviePage,
  MovieSummary,
  TrendingWindow,
} from '@/types/movie'

import { api } from './api'

/** Movie as returned by the WatchOrNot API (snake_case). */
interface ApiMovie {
  id: number
  title: string
  overview: string
  poster_url: string | null
  backdrop_url: string | null
  release_date: string | null
  release_year: number | null
  rating: number | null
  vote_count: number
  genre_ids: number[]
}

interface ApiMoviePage {
  page: number
  total_pages: number
  total_results: number
  results: ApiMovie[]
}

function toMovie(movie: ApiMovie): MovieSummary {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterUrl: movie.poster_url,
    backdropUrl: movie.backdrop_url,
    releaseDate: movie.release_date,
    releaseYear: movie.release_year,
    rating: movie.rating,
    voteCount: movie.vote_count,
    genreIds: movie.genre_ids,
  }
}

function toMoviePage(data: ApiMoviePage): MoviePage {
  return {
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(toMovie),
  }
}

interface ListOptions {
  page?: number
  /** Only used by the trending list. */
  window?: TrendingWindow
}

/** One of the curated TMDB lists (trending, popular, upcoming). */
export async function getMovieList(
  list: MovieListName,
  { page = 1, window }: ListOptions = {},
  signal?: AbortSignal,
): Promise<MoviePage> {
  const params = list === 'trending' ? { page, window: window ?? 'week' } : { page }
  const { data } = await api.get<ApiMoviePage>(`/movies/${list}/`, { params, signal })
  return toMoviePage(data)
}

/** Filtered and sorted catalogue for the Explore page. */
export async function discoverMovies(filters: DiscoverFilters, signal?: AbortSignal): Promise<MoviePage> {
  const { data } = await api.get<ApiMoviePage>('/movies/discover/', {
    params: {
      page: filters.page,
      sort: filters.sort,
      genre: filters.genre,
      year: filters.year,
      min_rating: filters.minRating,
    },
    signal,
  })
  return toMoviePage(data)
}

// Genres rarely change, so they are fetched once per page load and shared.
let genresRequest: Promise<Genre[]> | null = null

export function getGenres(): Promise<Genre[]> {
  genresRequest ??= api
    .get<{ results: Genre[] }>('/genres/')
    .then(({ data }) => data.results)
    .catch((error: unknown) => {
      genresRequest = null // allow a retry after a failure
      throw error
    })
  return genresRequest
}

/** Today's top 5 trending movies for the homepage hero (refreshed daily by the API). */
export async function getFeaturedMovies(signal?: AbortSignal): Promise<MovieSummary[]> {
  const { data } = await api.get<{ results: ApiMovie[] }>('/movies/featured/', { signal })
  return data.results.map(toMovie)
}
