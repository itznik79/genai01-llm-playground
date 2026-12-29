import { apiClient } from './apiClient'
import type { CatalogResponse } from '../types/api'

export async function getCatalog(signal?: AbortSignal): Promise<CatalogResponse> {
  const { data } = await apiClient.get<CatalogResponse>('/models', { signal })
  return data
}
