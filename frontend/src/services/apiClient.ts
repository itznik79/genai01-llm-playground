import axios from 'axios'

import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '../constants/config'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
})

export interface ApiError {
  status: number | null
  message: string
}

/** Normalize any thrown error into a predictable shape for the UI. */
export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    const message = typeof detail === 'string' ? detail : error.message
    return { status: error.response?.status ?? null, message }
  }
  return {
    status: null,
    message: error instanceof Error ? error.message : 'Unknown error',
  }
}
