import { forwardRef, memo } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const variantStyles: Record<Variant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-400',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-4 py-2 text-base gap-2',
  lg: 'px-6 py-3 text-lg gap-2.5',
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Accessible button with variant/size/loading/icon support.
 * Forwarded ref allows parent focus control (e.g. modals, forms).
 * Wrapped in memo — re-renders only when props change.
 */
export const Button = memo(
  forwardRef<HTMLButtonElement, ButtonProps>(
    (
      {
        variant = 'primary',
        size = 'md',
        loading = false,
        leftIcon,
        rightIcon,
        disabled,
        className = '',
        children,
        ...props
      },
      ref,
    ) => {
      const isDisabled = disabled || loading

      return (
        <button
          ref={ref}
          disabled={isDisabled}
          aria-busy={loading}
          className={[
            'inline-flex items-center justify-center rounded-md font-medium',
            'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
            'disabled:pointer-events-none disabled:opacity-50',
            variantStyles[variant],
            sizeStyles[size],
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        >
          {loading && (
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12" cy="12" r="10"
                stroke="currentColor" strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
          )}
          {!loading && leftIcon}
          {children}
          {!loading && rightIcon}
        </button>
      )
    },
  ),
)

Button.displayName = 'Button'
