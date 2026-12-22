import { useCallback, useEffect, useEffectEvent, useState } from 'react'
import axios from 'axios'

import { getErrorMessage } from '@/services/api'

interface Settled<T> {
  key: string
  data?: T
  error?: string
}

export interface ApiQuery<T> {
  data: T | undefined
  error: string | null
  isLoading: boolean
  retry: () => void
}

/**
 * Runs `fetcher` whenever `key` changes and tracks its loading, data and
 * error state. `key` must describe every input of the request (e.g. the
 * list name and page), so stale responses are never shown for new inputs.
 */
export function useApiQuery<T>(key: string, fetcher: (signal: AbortSignal) => Promise<T>): ApiQuery<T> {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T> | null>(null)
  const requestKey = `${key}#${attempt}`

  const run = useEffectEvent((signal: AbortSignal) => fetcher(signal))

  useEffect(() => {
    const controller = new AbortController()
    run(controller.signal)
      .then((data) => setSettled({ key: requestKey, data }))
      .catch((error: unknown) => {
        if (axios.isCancel(error)) return
        setSettled({ key: requestKey, error: getErrorMessage(error) })
      })
    return () => controller.abort()
  }, [requestKey])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  const current = settled?.key === requestKey ? settled : null
  return {
    data: current?.data,
    error: current?.error ?? null,
    isLoading: current === null,
    retry,
  }
}
