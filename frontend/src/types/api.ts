// Types mirror the backend contracts — single source of truth for API shapes.

export interface ParamSpec {
  min?: number
  max?: number
  default?: number
  supported?: boolean
}

export interface ModelParams {
  temperature?: ParamSpec
  top_p?: ParamSpec
  top_k?: ParamSpec
  [key: string]: ParamSpec | undefined
}

export interface CatalogModel {
  model_key: string
  label: string
  context_window: number | null
  max_output_tokens_limit: number
  params: ModelParams
}

export interface CatalogProvider {
  key: string
  label: string
  supports_system_prompt: boolean
  models: CatalogModel[]
}

export interface CatalogResponse {
  providers: CatalogProvider[]
}

export interface GenerateRequest {
  model: string
  system_prompt?: string | null
  user_prompt: string
  temperature: number
  max_output_tokens: number
  top_p?: number | null
  top_k?: number | null
}

export interface TokenUsage {
  input_tokens: number | null
  output_tokens: number | null
}

export interface GenerateResponse {
  text: string
  usage: TokenUsage
  latency_ms: number
  model: string
  provider: string
}
