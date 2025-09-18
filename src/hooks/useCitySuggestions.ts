import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { fetchCitySuggestions } from '../services/locationService'
import { LocationSuggestion } from '../types/weather'

type SuggestionsState = {
  suggestions: LocationSuggestion[]
  isLoading: boolean
  error: string | null
}

const idleState: SuggestionsState = {
  suggestions: [],
  isLoading: false,
  error: null,
}

export const useCitySuggestions = (query: string, enabled = true) => {
  const [state, setState] = useState<SuggestionsState>(idleState)
  const activeFetch = useRef<AbortController | null>(null)
  const debounceTimer = useRef<number | null>(null)

  const clearPending = useCallback(() => {
    if (debounceTimer.current) {
      window.clearTimeout(debounceTimer.current)
      debounceTimer.current = null
    }
    if (activeFetch.current) {
      activeFetch.current.abort()
      activeFetch.current = null
    }
  }, [])

  useEffect(() => {
    if (!enabled || query.trim().length < 2) {
      clearPending()
      setState(idleState)
      return
    }

    clearPending()

    debounceTimer.current = window.setTimeout(async () => {
      const controller = new AbortController()
      activeFetch.current = controller

      setState((prev) => ({ ...prev, isLoading: true, error: null }))

      try {
        const results = await fetchCitySuggestions(query, { signal: controller.signal })
        setState({ suggestions: results, isLoading: false, error: null })
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          return
        }

        setState({
          suggestions: [],
          isLoading: false,
          error: 'Unable to load suggestions right now',
        })
      }
    }, 250)

    return () => {
      clearPending()
    }
  }, [query, enabled, clearPending])

  return useMemo(
    () => ({
      suggestions: state.suggestions,
      isLoading: state.isLoading,
      error: state.error,
      hasSuggestions: state.suggestions.length > 0,
      reset: () => setState(idleState),
    }),
    [state.suggestions, state.isLoading, state.error],
  )
}

export type UseCitySuggestionsReturn = ReturnType<typeof useCitySuggestions>
