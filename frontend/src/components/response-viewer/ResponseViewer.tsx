import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { ErrorBanner } from '../common/ErrorBanner'
import { Spinner } from '../common/Spinner'

interface ResponseViewerProps {
  text: string | null
  loading: boolean
  error: string | null
  canRegenerate: boolean
  onCopy: () => void
  onClear: () => void
  onRegenerate: () => void
  onRetry: () => void
}

export function ResponseViewer({
  text,
  loading,
  error,
  canRegenerate,
  onCopy,
  onClear,
  onRegenerate,
  onRetry,
}: ResponseViewerProps) {
  return (
    <Card
      title="Response"
      className="flex-1"
      actions={
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onCopy} disabled={!text}>
            Copy
          </Button>
          <Button variant="ghost" onClick={onClear} disabled={!text && !error}>
            Clear
          </Button>
          <Button
            variant="secondary"
            onClick={onRegenerate}
            disabled={!canRegenerate || loading}
          >
            Regenerate
          </Button>
        </div>
      }
    >
      {loading && <Spinner label="Generating…" />}
      {!loading && error && <ErrorBanner message={error} onRetry={onRetry} />}
      {!loading && !error && text && (
        <pre className="whitespace-pre-wrap break-words font-sans text-sm text-slate-800 dark:text-slate-100">
          {text}
        </pre>
      )}
      {!loading && !error && !text && (
        <p className="text-sm text-slate-400">Run a prompt to see the response here.</p>
      )}
    </Card>
  )
}
