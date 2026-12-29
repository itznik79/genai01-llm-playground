import { apiClient } from './apiClient'
import type { GenerateRequest, GenerateResponse } from '../types/api'

export async function generate(
  payload: GenerateRequest,
  signal?: AbortSignal,
): Promise<GenerateResponse> {
  const { data } = await apiClient.post<GenerateResponse>(
    '/playground/generate',
    payload,
    { signal },
  )
  return data
}
