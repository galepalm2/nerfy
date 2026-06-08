import { useState, useEffect, useId, memo } from 'react'
import { useDebounce } from '@/hooks'

export interface SearchInputProps {
  label?: string
  placeholder?: string
  delay?: number
  onSearch: (value: string) => void
  className?: string
}

/**
 * Demonstrates useDebounce — fires onSearch only after the user
 * has stopped typing for `delay` ms, preventing excess API calls.
 */
export const SearchInput = memo(function SearchInput({
  label,
  placeholder = 'Search…',
  delay = 400,
  onSearch,
  className = '',
}: SearchInputProps) {
  const id = useId()
  const [value, setValue] = useState('')
  const debounced = useDebounce(value, delay)

  useEffect(() => {
    onSearch(debounced)
  }, [debounced, onSearch])

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  )
})
