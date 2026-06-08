import { useState, useEffect, useRef, useCallback } from 'react'
import type { AsyncState, FetchOptions } from '@/types'

/**
 * Declarative data fetching with automatic cleanup to prevent
 * state updates on unmounted components.
 */
export function useFetch<T>(url: string | null, options?: FetchOptions) {
  const [state, setState] = useState<AsyncState<T>>({ status: 'idle' })
  const abortRef = useRef<AbortController | null>(null)

  const execute = useCallback(async () => {
    if (!url) return

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    setState({ status: 'loading' })

    try {
      const { params, ...fetchOptions } = options ?? {}
      const fullUrl = params
        ? `${url}?${new URLSearchParams(params)}`
        : url

      const response = await fetch(fullUrl, {
        ...fetchOptions,
        signal: abortRef.current.signal,
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data = (await response.json()) as T
      setState({ status: 'success', data })
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return
      setState({ status: 'error', error: err instanceof Error ? err : new Error(String(err)) })
    }
  }, [url, options])

  useEffect(() => {
    execute()
    return () => abortRef.current?.abort()
  }, [execute])

  return { ...state, refetch: execute }
}
