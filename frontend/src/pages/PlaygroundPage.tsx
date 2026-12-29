import { useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { ErrorBanner } from '../components/common/ErrorBanner'
import { Spinner } from '../components/common/Spinner'
import { UsageMetrics } from '../components/metrics/UsageMetrics'
import {
  ParameterControls,
  type ParamValues,
} from '../components/model-settings/ParameterControls'
import { ProviderModelSelect } from '../components/model-settings/ProviderModelSelect'
import { SystemPromptField } from '../components/prompt-editor/SystemPromptField'
import { UserPromptField } from '../components/prompt-editor/UserPromptField'
import { ResponseViewer } from '../components/response-viewer/ResponseViewer'
import { useCatalog } from '../hooks/useCatalog'
import { useGenerate } from '../hooks/useGenerate'
import { copyToClipboard } from '../utils/clipboard'
import { defaultParamValues } from '../utils/params'
import type { GenerateRequest } from '../types/api'

export function PlaygroundPage() {
  const { catalog, loading: catalogLoading, error: catalogError, reload } = useCatalog()
  const { response, loading, error, run, cancel, clear } = useGenerate()

  const providers = catalog?.providers ?? []
  const [providerKey, setProviderKey] = useState('')
  const [modelKey, setModelKey] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [userPrompt, setUserPrompt] = useState('')
  const [params, setParams] = useState<ParamValues | null>(null)
  const lastPayload = useRef<GenerateRequest | null>(null)

  // Select the first provider once the catalog arrives.
  useEffect(() => {
    if (!providerKey && providers.length > 0) {
      setProviderKey(providers[0].key)
    }
  }, [providers, providerKey])

  const provider = useMemo(
    () => providers.find((p) => p.key === providerKey),
    [providers, providerKey],
  )

  // When the provider changes, select its first model (if current is invalid).
  useEffect(() => {
    if (provider && provider.models.length > 0) {
      const stillValid = provider.models.some((m) => m.model_key === modelKey)
      if (!stillValid) setModelKey(provider.models[0].model_key)
    }
  }, [provider, modelKey])

  const model = useMemo(
    () => provider?.models.find((m) => m.model_key === modelKey),
    [provider, modelKey],
  )

  // When the model changes, reset parameters to that model's defaults.
  useEffect(() => {
    if (model) setParams(defaultParamValues(model))
  }, [model])

  const canGenerate = Boolean(
    model && params && userPrompt.trim().length > 0 && !loading,
  )

  async function handleGenerate() {
    if (!model || !params) return
    const payload: GenerateRequest = {
      model: model.model_key,
      system_prompt: systemPrompt.trim() ? systemPrompt : null,
      user_prompt: userPrompt,
      temperature: params.temperature,
      max_output_tokens: params.max_output_tokens,
      top_p: params.top_p,
      top_k: params.top_k,
    }
    lastPayload.current = payload
    await run(payload)
  }

  async function handleRegenerate() {
    if (lastPayload.current) await run(lastPayload.current)
  }

  async function handleCopy() {
    if (response?.text) await copyToClipboard(response.text)
  }

  if (catalogLoading) {
    return (
      <div className="p-6">
        <Spinner label="Loading models…" />
      </div>
    )
  }

  if (catalogError) {
    return (
      <div className="p-6">
        <ErrorBanner message={catalogError.message} onRetry={reload} />
      </div>
    )
  }

  if (providers.length === 0) {
    return (
      <div className="p-6 text-sm text-slate-500">No providers configured yet.</div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_340px]">
      {/* Main column: prompts + response */}
      <div className="flex flex-col gap-4">
        <Card title="Prompt">
          <div className="flex flex-col gap-3">
            <SystemPromptField
              value={systemPrompt}
              onChange={setSystemPrompt}
              disabled={!provider?.supports_system_prompt}
            />
            <UserPromptField value={userPrompt} onChange={setUserPrompt} />
            <div className="flex gap-2">
              <Button onClick={handleGenerate} disabled={!canGenerate}>
                {loading ? 'Generating…' : 'Generate'}
              </Button>
              {loading && (
                <Button variant="secondary" onClick={cancel}>
                  Stop
                </Button>
              )}
            </div>
          </div>
        </Card>

        <ResponseViewer
          text={response?.text ?? null}
          loading={loading}
          error={error?.message ?? null}
          canRegenerate={Boolean(lastPayload.current)}
          onCopy={handleCopy}
          onClear={clear}
          onRegenerate={handleRegenerate}
          onRetry={handleRegenerate}
        />
      </div>

      {/* Right panel: model + parameters + usage */}
      <div className="flex flex-col gap-4">
        <Card title="Model">
          <ProviderModelSelect
            providers={providers}
            providerKey={providerKey}
            modelKey={modelKey}
            onProviderChange={setProviderKey}
            onModelChange={setModelKey}
          />
        </Card>

        {model && params && (
          <Card title="Parameters">
            <ParameterControls
              model={model}
              values={params}
              onChange={(patch) =>
                setParams((prev) => (prev ? { ...prev, ...patch } : prev))
              }
            />
          </Card>
        )}

        <UsageMetrics response={response} />
      </div>
    </div>
  )
}
