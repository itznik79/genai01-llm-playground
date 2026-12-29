import { useCallback, useEffect, useState } from 'react'

import { getCatalog } from '../services/catalogApi'
import { toApiError, type ApiError } from '../services/apiClient'
import type { CatalogResponse } from '../types/api'

interface UseCatalogResult {
  catalog: CatalogResponse | null
  loading: boolean
  error: ApiError | null
  reload: () => void
}

/** Loads the provider/model catalog from the backend (server state). */
export function useCatalog(): UseCatalogResult {
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    getCatalog(controller.signal)
      .then(setCatalog)
      .catch((err) => {
        if (!controller.signal.aborted) setError(toApiError(err))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [reloadToken])

  const reload = useCallback(() => setReloadToken((token) => token + 1), [])

  return { catalog, loading, error, reload }
}
