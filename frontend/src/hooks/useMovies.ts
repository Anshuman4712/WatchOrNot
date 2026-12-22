import { discoverMovies, getFeaturedMovies, getGenres, getMovieList } from '@/services/movies'
import type { DiscoverFilters, MovieListName, TrendingWindow } from '@/types/movie'

import { useApiQuery } from './useApiQuery'

/** A curated list such as popular or trending. */
export function useMovieList(list: MovieListName, options: { page?: number; window?: TrendingWindow } = {}) {
  const { page = 1, window } = options
  return useApiQuery(`list:${list}:${page}:${window ?? ''}`, (signal) =>
    getMovieList(list, { page, window }, signal),
  )
}

/** Filtered catalogue for the Explore page. */
export function useDiscoverMovies(filters: DiscoverFilters) {
  const key = `discover:${filters.sort}:${filters.genre ?? ''}:${filters.year ?? ''}:${filters.minRating ?? ''}:${filters.page}`
  return useApiQuery(key, (signal) => discoverMovies(filters, signal))
}

/** All TMDB movie genres (fetched once and shared). */
export function useGenres() {
  return useApiQuery('genres', () => getGenres())
}

/** Top 5 trending movies for the homepage hero. */
export function useFeaturedMovies() {
  return useApiQuery('featured', (signal) => getFeaturedMovies(signal))
}
