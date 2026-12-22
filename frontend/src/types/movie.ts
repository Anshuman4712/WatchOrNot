/**
 * Minimal movie shape used by cards and grids. It is filled from real TMDB
 * data once the integration lands (Stage 4).
 */
export interface MovieSummary {
  id: number
  title: string
  /** Full poster image URL, or null when the movie has no poster. */
  posterUrl: string | null
  /** Four-digit release year, or null when unknown. */
  releaseYear: number | null
  /** Average rating out of 10, or null when there are no ratings. */
  rating: number | null
}
