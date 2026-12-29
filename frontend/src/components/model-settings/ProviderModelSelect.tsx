import { Select } from '../common/Select'
import type { CatalogProvider } from '../../types/api'

interface ProviderModelSelectProps {
  providers: CatalogProvider[]
  providerKey: string
  modelKey: string
  onProviderChange: (key: string) => void
  onModelChange: (key: string) => void
}

export function ProviderModelSelect({
  providers,
  providerKey,
  modelKey,
  onProviderChange,
  onModelChange,
}: ProviderModelSelectProps) {
  const provider = providers.find((p) => p.key === providerKey)
  const models = provider?.models ?? []

  return (
    <div className="flex flex-col gap-3">
      <Select
        label="Provider"
        value={providerKey}
        onChange={(event) => onProviderChange(event.target.value)}
        options={providers.map((p) => ({ value: p.key, label: p.label }))}
      />
      <Select
        label="Model"
        value={modelKey}
        onChange={(event) => onModelChange(event.target.value)}
        options={models.map((m) => ({ value: m.model_key, label: m.label }))}
      />
    </div>
  )
}
