import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'

import { getErrorMessage } from '@/services/api'
import { getHealth } from '@/services/health'
import type { HealthResponse } from '@/types/api'

type HealthState =
  | { status: 'loading' }
  | { status: 'online'; data: HealthResponse }
  | { status: 'offline'; error: string }

/** Checks whether the Django API is reachable. */
export function useBackendHealth() {
  const [state, setState] = useState<HealthState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getHealth(controller.signal)
      .then((data) => setState({ status: 'online', data }))
      .catch((error: unknown) => {
        if (axios.isCancel(error)) return
        setState({ status: 'offline', error: getErrorMessage(error) })
      })

    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { state, retry }
}
