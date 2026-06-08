import { lazy } from 'react'
import { AsyncBoundary } from '@/components/patterns/AsyncBoundary/AsyncBoundary'
import { useTheme } from '@/context/ThemeContext'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

// Code-split heavy pages — only loaded when rendered
const SuitCatalog = lazy(() => import('./pages/SuitCatalog'))

export default function App() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="min-h-screen p-8 bg-white dark:bg-gray-900 transition-colors">
      <header className="max-w-4xl mx-auto mb-10 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Nerfy React Library</h1>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </Button>
      </header>

      <main className="max-w-4xl mx-auto space-y-8">
        <Card
          title="Component Library"
          description="Production-ready React patterns for Upwork clients"
        >
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Demonstrates: functional components, TypeScript, custom hooks, context + useReducer,
            performance optimization (memo, debounce, lazy loading), accessibility, and testing.
          </p>
        </Card>

        <AsyncBoundary>
          <SuitCatalog />
        </AsyncBoundary>
      </main>
    </div>
  )
}
