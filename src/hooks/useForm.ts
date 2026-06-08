import { useState, useCallback } from 'react'
import type { FormState, FormStatus } from '@/types'

type Validator<T> = Partial<Record<keyof T, (value: unknown) => string | undefined>>

/**
 * Minimal form state manager — tracks values, per-field errors,
 * and submission status without pulling in a full form library.
 * Swap for React Hook Form on complex forms.
 */
export function useForm<T extends Record<string, unknown>>(
  initialValues: T,
  validators?: Validator<T>,
) {
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    status: 'idle',
  })

  const setField = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setFormState((prev) => ({
      ...prev,
      values: { ...prev.values, [field]: value },
      errors: { ...prev.errors, [field]: validators?.[field]?.(value) },
    }))
  }, [validators])

  const validate = useCallback((): boolean => {
    if (!validators) return true
    const errors: Partial<Record<keyof T, string>> = {}
    let valid = true

    for (const key in validators) {
      const message = validators[key]?.(formState.values[key])
      if (message) {
        errors[key] = message
        valid = false
      }
    }

    setFormState((prev) => ({ ...prev, errors }))
    return valid
  }, [validators, formState.values])

  const setStatus = useCallback((status: FormStatus) => {
    setFormState((prev) => ({ ...prev, status }))
  }, [])

  const reset = useCallback(() => {
    setFormState({ values: initialValues, errors: {}, status: 'idle' })
  }, [initialValues])

  return { ...formState, setField, validate, setStatus, reset }
}
