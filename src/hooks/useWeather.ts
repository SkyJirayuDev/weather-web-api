import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { fetchWeatherByCity } from '../services/weatherService'
import {
  ForecastEntry,
  WeatherServiceError,
  WeatherSummary,
  WeatherUnits,
} from '../types/weather'

type WeatherStatus = 'idle' | 'loading' | 'success' | 'error'

type WeatherState = {
  current: WeatherSummary | null
  forecast: ForecastEntry[]
  status: WeatherStatus
  error: string | null
  lastQuery: string | null
  units: WeatherUnits
}

const DEFAULT_CITY = 'Bangkok'
const DEFAULT_UNITS: WeatherUnits = 'metric'

const initialState: WeatherState = {
  current: null,
  forecast: [],
  status: 'idle',
  error: null,
  lastQuery: null,
  units: DEFAULT_UNITS,
}

export const useWeather = (
  initialQuery = DEFAULT_CITY,
  initialUnits: WeatherUnits = DEFAULT_UNITS,
) => {
  const [state, setState] = useState<WeatherState>({
    ...initialState,
    units: initialUnits,
  })

  const pendingRequest = useRef<AbortController | null>(null) // ensures we cancel the previous fetch when a new search starts

  const loadWeather = useCallback(
    async (query: string, unitsOverride?: WeatherUnits) => {
      const units = unitsOverride ?? state.units

      if (pendingRequest.current) {
        pendingRequest.current.abort() // drop stale requests so the UI only reflects the latest search
      }

      const controller = new AbortController()
      pendingRequest.current = controller

      setState((prev) => ({
        ...prev,
        status: 'loading',
        error: null,
      }))

      try {
        const result = await fetchWeatherByCity(query, units, controller.signal)
        setState({
          current: result.current,
          forecast: result.forecast,
          status: 'success',
          error: null,
          lastQuery: query,
          units,
        })
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          return
        }

        const message =
          error instanceof WeatherServiceError
            ? error.message
            : 'Unable to fetch weather data right now'

        setState((prev) => ({
          ...prev,
          status: 'error',
          error: message,
        }))
      }
    },
    [state.units],
  )

  const search = useCallback(
    async (query: string) => {
      await loadWeather(query)
    },
    [loadWeather],
  )

  const setUnits = useCallback(
    async (next: WeatherUnits) => {
      setState((prev) => ({ ...prev, units: next }))

      if (!state.lastQuery) {
        return
      }

      await loadWeather(state.lastQuery, next)
    },
    [loadWeather, state.lastQuery],
  )

  useEffect(() => {
    loadWeather(initialQuery, initialUnits)

    return () => {
      if (pendingRequest.current) {
        pendingRequest.current.abort() // clean up inflight network work on unmount
      }
    }
  }, [initialQuery, initialUnits, loadWeather])

  const isLoading = state.status === 'loading'
  const hasData = state.status === 'success' && state.current

  return useMemo(
    () => ({
      current: state.current,
      forecast: state.forecast,
      status: state.status,
      error: state.error,
      lastQuery: state.lastQuery,
      units: state.units,
      isLoading,
      hasData,
      search,
      setUnits,
      reload: async () => {
        if (state.lastQuery) {
          await loadWeather(state.lastQuery)
        }
      },
    }),
    [
      state.current,
      state.error,
      state.forecast,
      state.lastQuery,
      state.status,
      state.units,
      isLoading,
      hasData,
      search,
      setUnits,
      loadWeather,
    ],
  )
}

export type UseWeatherReturn = ReturnType<typeof useWeather>
