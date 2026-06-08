import { Suspense } from 'react'
import { ErrorBoundary } from '@/components/patterns/ErrorBoundary/ErrorBoundary'

interface AsyncBoundaryProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  errorFallback?: React.ReactNode | ((error: Error, reset: () => void) => React.ReactNode)
}

/**
 * Composes Suspense + ErrorBoundary into a single wrapper.
 * One import handles both loading and error states — the standard
 * pattern for async components and React.lazy() code splitting.
 */
export function AsyncBoundary({
  children,
  fallback = <DefaultSkeleton />,
  errorFallback,
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary fallback={errorFallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ErrorBoundary>
  )
}

function DefaultSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-4 rounded bg-gray-200 animate-pulse" style={{ width: `${80 - i * 15}%` }} />
      ))}
    </div>
  )
}
