/**
 * Frontend runtime configuration.
 *
 * Only public, non-secret values belong here. Secrets (e.g. the TMDB API key)
 * live exclusively on the backend.
 */
export const config = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api').replace(/\/+$/, ''),
} as const
