/**
 * Locale-aware currency formatter. Centralise here so changing
 * locale/currency only needs one edit.
 */
export function formatCurrency(
  amount: number,
  currency = 'USD',
  locale = 'en-US',
): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
}

/**
 * Relative time formatter — "2 hours ago", "in 3 days", etc.
 */
export function formatRelativeTime(date: Date, locale = 'en-US'): string {
  const diff = date.getTime() - Date.now()
  const seconds = Math.round(diff / 1000)
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })

  const thresholds: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, 'second'],
    [3600, 'minute'],
    [86400, 'hour'],
    [2592000, 'day'],
    [31536000, 'month'],
  ]

  for (const [threshold, unit] of thresholds) {
    if (Math.abs(seconds) < threshold) {
      const divisor = threshold / (unit === 'second' ? 1 : threshold)
      return rtf.format(Math.round(seconds / (divisor || 1)), unit)
    }
  }

  return rtf.format(Math.round(seconds / 31536000), 'year')
}

export function truncate(str: string, maxLength: number): string {
  return str.length > maxLength ? `${str.slice(0, maxLength - 1)}…` : str
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
