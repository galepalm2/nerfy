import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface Props {
  fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode)
  onError?: (error: Error, info: ErrorInfo) => void
  children: ReactNode
}

interface State {
  error: Error | null
}

/**
 * Class component required — React error boundaries can only be class-based.
 * Catches render/lifecycle errors and prevents the entire tree from crashing.
 * Use a render-prop fallback to give users a retry button.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info)
  }

  reset = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    const { fallback, children } = this.props

    if (error) {
      if (typeof fallback === 'function') return fallback(error, this.reset)
      if (fallback) return fallback

      return (
        <div role="alert" className="p-6 rounded-lg border border-red-200 bg-red-50 text-red-900">
          <h2 className="font-semibold text-lg mb-2">Something went wrong</h2>
          <p className="text-sm mb-4 font-mono">{error.message}</p>
          <button
            onClick={this.reset}
            className="text-sm px-3 py-1.5 rounded bg-red-100 hover:bg-red-200 font-medium"
          >
            Try again
          </button>
        </div>
      )
    }

    return children
  }
}
