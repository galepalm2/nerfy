import { useState, useRef, useEffect, memo } from 'react'

export interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  placeholder?: string
  aspectRatio?: string
}

/**
 * Performance pattern: uses IntersectionObserver to defer loading
 * until the image enters the viewport. Falls back gracefully if
 * the observer API isn't available (SSR, old browsers).
 */
export const LazyImage = memo(function LazyImage({
  src,
  alt,
  placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E',
  aspectRatio = '16/9',
  className = '',
  ...props
}: LazyImageProps) {
  const [currentSrc, setCurrentSrc] = useState(placeholder)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const el = imgRef.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      setCurrentSrc(src)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCurrentSrc(src)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [src])

  return (
    <div style={{ aspectRatio }} className={`relative overflow-hidden bg-gray-100 ${className}`}>
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gray-200" aria-hidden="true" />
      )}
    </div>
  )
})
