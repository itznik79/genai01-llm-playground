import { Card } from '../common/Card'
import type { GenerateResponse } from '../../types/api'

interface UsageMetricsProps {
  response: GenerateResponse | null
}

export function UsageMetrics({ response }: UsageMetricsProps) {
  if (!response) return null

  const input = response.usage.input_tokens
  const output = response.usage.output_tokens
  const total = (input ?? 0) + (output ?? 0)

  const items: Array<[string, string | number]> = [
    ['Input tokens', input ?? '—'],
    ['Output tokens', output ?? '—'],
    ['Total tokens', total || '—'],
    ['Latency', `${response.latency_ms} ms`],
    ['Model', response.model],
    ['Provider', response.provider],
  ]

  return (
    <Card title="Usage">
      <dl className="grid grid-cols-2 gap-3 text-sm">
        {items.map(([key, value]) => (
          <div key={key} className="flex flex-col">
            <dt className="text-xs text-slate-400">{key}</dt>
            <dd className="font-medium text-slate-700 dark:text-slate-200">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
