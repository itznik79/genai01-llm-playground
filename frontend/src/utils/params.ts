import { DEFAULT_MAX_OUTPUT_TOKENS } from '../constants/config'
import type { ParamValues } from '../components/model-settings/ParameterControls'
import type { CatalogModel } from '../types/api'

/** Build the initial parameter values for a model from its capabilities. */
export function defaultParamValues(model: CatalogModel): ParamValues {
  const { temperature, top_p, top_k } = model.params
  return {
    temperature: temperature?.default ?? 0.7,
    max_output_tokens: Math.min(
      DEFAULT_MAX_OUTPUT_TOKENS,
      model.max_output_tokens_limit,
    ),
    top_p: top_p?.supported ? top_p.default ?? null : null,
    top_k: top_k?.supported ? top_k.default ?? null : null,
  }
}
