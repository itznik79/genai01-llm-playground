import { NumberInput } from '../common/NumberInput'
import { Slider } from '../common/Slider'
import type { CatalogModel } from '../../types/api'

export interface ParamValues {
  temperature: number
  max_output_tokens: number
  top_p: number | null
  top_k: number | null
}

interface ParameterControlsProps {
  model: CatalogModel
  values: ParamValues
  onChange: (patch: Partial<ParamValues>) => void
}

/**
 * Renders parameter controls dynamically from the model's capabilities:
 * a control only appears when that model actually supports the parameter,
 * and its bounds come straight from the catalog.
 */
export function ParameterControls({ model, values, onChange }: ParameterControlsProps) {
  const { temperature, top_p, top_k } = model.params

  return (
    <div className="flex flex-col gap-4">
      {temperature && (
        <Slider
          label="Temperature"
          value={values.temperature}
          min={temperature.min ?? 0}
          max={temperature.max ?? 2}
          step={0.01}
          onChange={(value) => onChange({ temperature: value })}
        />
      )}

      <NumberInput
        label="Max output tokens"
        value={values.max_output_tokens}
        min={1}
        max={model.max_output_tokens_limit}
        onChange={(value) => onChange({ max_output_tokens: value })}
      />

      {top_p?.supported && (
        <Slider
          label="Top-P"
          value={values.top_p ?? top_p.default ?? 1}
          min={top_p.min ?? 0}
          max={top_p.max ?? 1}
          step={0.01}
          onChange={(value) => onChange({ top_p: value })}
        />
      )}

      {top_k?.supported && (
        <NumberInput
          label="Top-K"
          value={values.top_k ?? top_k.default ?? 1}
          min={top_k.min ?? 1}
          max={top_k.max}
          onChange={(value) => onChange({ top_k: value })}
        />
      )}
    </div>
  )
}
