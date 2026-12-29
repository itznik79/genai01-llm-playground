// Centralized app configuration & static data (no magic values scattered in code).

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:6000/api/v1'

export const REQUEST_TIMEOUT_MS = 60_000

export const THEME_STORAGE_KEY = 'llm-playground-theme'

// Fallback default for max output tokens when a model allows more.
export const DEFAULT_MAX_OUTPUT_TOKENS = 1024
