import axios from 'axios'

import { config } from '@/lib/config'

/** Shared Axios instance for all requests to the WatchOrNot backend. */
export const api = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 10_000,
  headers: {
    Accept: 'application/json',
  },
})

/** Turns any thrown value from an API call into a readable message. */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      // The API answers errors with { detail: "..." } where it can.
      const detail: unknown = (error.response.data as { detail?: unknown } | undefined)?.detail
      if (typeof detail === 'string' && detail) return detail
      return `Request failed with status ${error.response.status}`
    }
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out'
    }
    return 'Unable to reach the server'
  }
  return error instanceof Error ? error.message : 'Something went wrong'
}
