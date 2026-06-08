import { useState, useEffect } from 'react'

interface WindowSize {
  width: number
  height: number
}

/**
 * Returns the current window dimensions and updates on resize.
 * Debounced at 100ms to avoid layout thrashing.
 */
export function useWindowSize(): WindowSize {
  const [size, setSize] = useState<WindowSize>({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const handler = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        setSize({ width: window.innerWidth, height: window.innerHeight })
      }, 100)
    }

    window.addEventListener('resize', handler)
    return () => {
      window.removeEventListener('resize', handler)
      clearTimeout(timer)
    }
  }, [])

  return size
}
