export type WeatherUnits = 'metric' | 'imperial'

export interface WeatherSummary {
  locationName: string
  country: string
  timezoneOffset: number
  temperature: number
  feelsLike: number
  description: string
  icon: string
  humidity: number
  pressure: number
  windSpeed: number
  windDirection: number
  visibility: number
  sunrise: number
  sunset: number
  observationTime: number
}

export interface ForecastEntry {
  timestamp: number
  temperature: number
  feelsLike: number
  description: string
  icon: string
  precipitationChance: number
  humidity: number
  windSpeed: number
}

export interface WeatherBundle {
  current: WeatherSummary
  forecast: ForecastEntry[]
}

export interface LocationSuggestion {
  id: string
  name: string
  state?: string
  country: string
  countryName: string
  latitude: number
  longitude: number
  displayName: string
  searchValue: string
}

export class WeatherServiceError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WeatherServiceError'
  }
}
