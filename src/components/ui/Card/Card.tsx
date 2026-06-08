import { memo } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CardProps {
  title?: string
  description?: string
  footer?: React.ReactNode
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}

// ─── Sub-components (compound pattern) ───────────────────────────────────────

function CardHeader({ title, description }: Pick<CardProps, 'title' | 'description'>) {
  if (!title && !description) return null
  return (
    <div className="px-6 pt-6 pb-2">
      {title && <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>}
      {description && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>}
    </div>
  )
}

function CardBody({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return <div className="px-6 py-4">{children}</div>
}

function CardFooter({ footer }: { footer?: React.ReactNode }) {
  if (!footer) return null
  return (
    <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700">
      {footer}
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export const Card = memo(function Card({
  title,
  description,
  footer,
  className = '',
  children,
  onClick,
}: CardProps) {
  const interactive = !!onClick

  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={interactive ? (e) => e.key === 'Enter' && onClick?.() : undefined}
      className={[
        'rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800',
        interactive ? 'cursor-pointer hover:shadow-md transition-shadow' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <CardHeader title={title} description={description} />
      <CardBody>{children}</CardBody>
      <CardFooter footer={footer} />
    </div>
  )
})
