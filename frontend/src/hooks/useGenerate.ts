import { useCallback, useRef, useState } from 'react'

import { generate } from '../services/playgroundApi'
import { toApiError, type ApiError } from '../services/apiClient'
import type { GenerateRequest, GenerateResponse } from '../types/api'

interface UseGenerateResult {
  response: GenerateResponse | null
  loading: boolean
  error: ApiError | null
  run: (payload: GenerateRequest) => Promise<void>
  cancel: () => void
  clear: () => void
}

/** Manages the generate request lifecycle: loading, error, abort/cancel. */
export function useGenerate(): UseGenerateResult {
  const [response, setResponse] = useState<GenerateResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ApiError | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  const run = useCallback(async (payload: GenerateRequest) => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setLoading(true)
    setError(null)
    try {
      const data = await generate(payload, controller.signal)
      if (!controller.signal.aborted) setResponse(data)
    } catch (err) {
      if (!controller.signal.aborted) setError(toApiError(err))
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, [])

  const cancel = useCallback(() => {
    controllerRef.current?.abort()
    setLoading(false)
  }, [])

  const clear = useCallback(() => {
    setResponse(null)
    setError(null)
  }, [])

  return { response, loading, error, run, cancel, clear }
}
