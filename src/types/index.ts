// ─── Common utility types ─────────────────────────────────────────────────────

export type WithChildren<T = Record<string, never>> = T & {
  children: React.ReactNode
}

export type WithClassName<T = Record<string, never>> = T & {
  className?: string
}

export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

// ─── API / fetch types ────────────────────────────────────────────────────────

export interface FetchOptions extends RequestInit {
  params?: Record<string, string>
}

// ─── Form types ───────────────────────────────────────────────────────────────

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export interface FormState<T> {
  values: T
  errors: Partial<Record<keyof T, string>>
  status: FormStatus
}

// ─── Theme types ──────────────────────────────────────────────────────────────

export type Theme = 'light' | 'dark' | 'system'
