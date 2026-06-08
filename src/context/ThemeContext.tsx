import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import type { Theme, WithChildren } from '@/types'

// ─── State ────────────────────────────────────────────────────────────────────

interface ThemeState {
  theme: Theme
  resolved: 'light' | 'dark'
}

type ThemeAction = { type: 'SET_THEME'; payload: Theme }

function resolveTheme(theme: Theme): 'light' | 'dark' {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }
  return theme
}

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case 'SET_THEME':
      return { theme: action.payload, resolved: resolveTheme(action.payload) }
    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface ThemeContextValue {
  theme: Theme
  resolved: 'light' | 'dark'
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: WithChildren) {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({
    theme: 'system' as Theme,
    resolved: resolveTheme('system'),
  }))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.resolved)
    document.documentElement.classList.toggle('dark', state.resolved === 'dark')
  }, [state.resolved])

  // Listen for OS-level preference changes when theme is 'system'
  useEffect(() => {
    if (state.theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => dispatch({ type: 'SET_THEME', payload: 'system' })
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [state.theme])

  const value = useMemo(
    () => ({
      theme: state.theme,
      resolved: state.resolved,
      setTheme: (theme: Theme) => dispatch({ type: 'SET_THEME', payload: theme }),
    }),
    [state],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
