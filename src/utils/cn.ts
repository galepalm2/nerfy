/**
 * Lightweight className merger — same idea as clsx/classnames
 * but zero dependencies. Filters falsy values and joins the rest.
 */
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ')
}
