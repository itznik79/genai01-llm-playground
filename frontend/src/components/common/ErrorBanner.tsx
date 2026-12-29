import { Button } from './Button'

interface ErrorBannerProps {
  message: string
  onRetry?: () => void
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
      <span className="break-words">{message}</span>
      {onRetry && (
        <Button variant="ghost" onClick={onRetry} className="shrink-0">
          Retry
        </Button>
      )}
    </div>
  )
}
