import { LocationSuggestion, WeatherServiceError } from '../types/weather'

const GEO_BASE_URL = 'https://api.openweathermap.org/geo/1.0/'

type RawLocation = {
  name: string
  local_names?: Record<string, string>
  lat: number
  lon: number
  country: string
  state?: string
}

const DEFAULT_SUGGESTION_LIMIT = 12
const FETCH_LIMIT = 25

const regionDisplayNames =
  typeof Intl !== 'undefined' && typeof Intl.DisplayNames !== 'undefined'
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null

const getCountryName = (code: string): string => {
  if (!code) {
    return 'Unknown'
  }

  if (!regionDisplayNames) {
    return code
  }

  try {
    return regionDisplayNames.of(code) ?? code
  } catch (error) {
    return code
  }
}

const normalise = (value?: string) => value?.toLowerCase() ?? ''

const mapLocation = (entry: RawLocation, index: number, query: string): LocationSuggestion => {
  const countryName = getCountryName(entry.country)
  const parts = [entry.name]
  if (entry.state) {
    parts.push(entry.state)
  }
  parts.push(countryName)

  const queryLower = normalise(query)
  const display = parts.join(', ')

  const searchParts = [entry.name]
  if (entry.state) {
    searchParts.push(entry.state)
  }
  searchParts.push(entry.country)

  return {
    id: `${entry.lat},${entry.lon}-${index}`,
    name: entry.name,
    state: entry.state,
    country: entry.country,
    countryName,
    latitude: entry.lat,
    longitude: entry.lon,
    displayName: display,
    searchValue: searchParts.join(', '),
  }
}

const scoreSuggestion = (entry: RawLocation, suggestion: LocationSuggestion, query: string) => {
  const queryLower = normalise(query)
  if (!queryLower) {
    return 0
  }

  const targetName = normalise(entry.name)
  const targetState = normalise(entry.state)
  const targetCountryCode = normalise(entry.country)
  const targetCountryName = normalise(suggestion.countryName)

  let score = 0

  if (targetName === queryLower) {
    score += 140
  } else if (targetName.startsWith(queryLower)) {
    score += 100
  } else if (targetName.includes(queryLower)) {
    score += 55
  }

  if (targetState) {
    if (targetState === queryLower) {
      score += 80
    } else if (targetState.startsWith(queryLower)) {
      score += 45
    }
  }

  if (targetCountryName === queryLower) {
    score += 130
  } else if (targetCountryName.startsWith(queryLower)) {
    score += 90
  } else if (targetCountryName.includes(queryLower)) {
    score += 40
  }

  if (targetCountryCode === queryLower) {
    score += 50
  }

  if (entry.local_names) {
    const match = Object.values(entry.local_names).some((value) => normalise(value).startsWith(queryLower))
    if (match) {
      score += 35
    }
  }

  return score
}

type CitySuggestionOptions = {
  limit?: number
  signal?: AbortSignal
}

export const fetchCitySuggestions = async (
  query: string,
  options: CitySuggestionOptions = {},
): Promise<LocationSuggestion[]> => {
  const { limit = DEFAULT_SUGGESTION_LIMIT, signal } = options
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY
  if (!apiKey) {
    throw new WeatherServiceError('Missing VITE_WEATHER_API_KEY environment variable')
  }

  if (!query.trim()) {
    return []
  }

  const effectiveLimit = limit
  const fetchLimit = Math.max(effectiveLimit, FETCH_LIMIT)

  const url = new URL('direct', GEO_BASE_URL)
  url.searchParams.set('q', query)
  url.searchParams.set('limit', String(fetchLimit))
  url.searchParams.set('appid', apiKey)

  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new WeatherServiceError('Unable to fetch location suggestions')
  }

  const payload = (await response.json()) as RawLocation[]

  const ranked = payload.map((location, index) => {
    const suggestion = mapLocation(location, index, query)
    const score = scoreSuggestion(location, suggestion, query)
    return { suggestion, score, index }
  })

  ranked.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score
    }
    return a.index - b.index
  })

  return ranked
    .slice(0, effectiveLimit)
    .map((entry) => entry.suggestion)
}
