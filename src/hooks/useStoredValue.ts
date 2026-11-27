import { useState } from 'react'

interface StoredState<T> {
  value: T
  error: string
}

function readStoredValue<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
): StoredState<T> {
  try {
    const stored = window.localStorage.getItem(key)
    if (stored === null) return { value: initialValue, error: '' }
    const parsed: unknown = JSON.parse(stored)
    if (!isValid(parsed)) throw new Error('Stored preferences have an unexpected format.')
    return { value: parsed, error: '' }
  } catch (error) {
    return {
      value: initialValue,
      error: error instanceof Error
        ? `${error.message} Update the form and save a fresh value.`
        : 'Saved preferences could not be read. Update the form and save a fresh value.',
    }
  }
}

export function useStoredValue<T>(key: string, initialValue: T, isValid: (value: unknown) => value is T) {
  const [state, setState] = useState(() => readStoredValue(key, initialValue, isValid))

  function save(nextValue: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(nextValue))
      setState({ value: nextValue, error: '' })
      return true
    } catch {
      setState((current) => ({
        ...current,
        error: 'Your changes could not be saved in this browser. Check storage permissions and try again.',
      }))
      return false
    }
  }

  return { ...state, save, loaded: true }
}
