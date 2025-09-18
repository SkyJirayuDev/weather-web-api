import {
  ForecastEntry,
  WeatherBundle,
  WeatherServiceError,
  WeatherSummary,
  WeatherUnits,
} from '../types/weather'

const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/'

const endpoint = (path: string, params: Record<string, string | number>) => {
  const url = new URL(path, API_BASE_URL)
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value))
  })
  return url.toString()
}

const fetchJson = async <T>(url: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    let message = response.statusText
    try {
      const data = (await response.json()) as { message?: string }
      message = data.message ?? message
    } catch (error) {
      // ignore JSON parse failure and use statusText instead
    }
    throw new WeatherServiceError(message)
  }
  return (await response.json()) as T
}

type OpenWeatherCurrent = {
  coord: { lon: number; lat: number }
  weather: Array<{ id: number; main: string; description: string; icon: string }>
  base: string
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  visibility: number
  wind: { speed: number; deg: number }
  clouds: { all: number }
  dt: number
  sys: { country: string; sunrise: number; sunset: number }
  timezone: number
  id: number
  name: string
}

type OpenWeatherForecast = {
  cod: string
  message: number
  cnt: number
  list: Array<{
    dt: number
    main: {
      temp: number
      feels_like: number
      temp_min: number
      temp_max: number
      pressure: number
      humidity: number
    }
    weather: Array<{ description: string; icon: string }>
    clouds: { all: number }
    wind: { speed: number }
    visibility: number
    pop?: number
    dt_txt: string
  }>
  city: {
    id: number
    name: string
    coord: { lat: number; lon: number }
    country: string
    timezone: number
    sunrise: number
    sunset: number
  }
}

const mapCurrentWeather = (data: OpenWeatherCurrent): WeatherSummary => {
  const primary = data.weather[0]
  return {
    locationName: data.name,
    country: data.sys.country,
    timezoneOffset: data.timezone,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    description: primary?.description ?? 'Unknown conditions',
    icon: primary?.icon ?? '01d',
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    windSpeed: data.wind.speed,
    windDirection: data.wind.deg ?? 0,
    visibility: data.visibility,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    observationTime: data.dt,
  }
}

const mapForecast = (data: OpenWeatherForecast): ForecastEntry[] =>
  data.list.slice(0, 8).map((entry) => {
    const primary = entry.weather[0]
    return {
      timestamp: entry.dt,
      temperature: entry.main.temp,
      feelsLike: entry.main.feels_like,
      description: primary?.description ?? 'Unknown conditions',
      icon: primary?.icon ?? '01d',
      precipitationChance: entry.pop ?? 0,
      humidity: entry.main.humidity,
      windSpeed: entry.wind.speed,
    }
  })

export const fetchWeatherByCity = async (
  query: string,
  units: WeatherUnits,
  signal?: AbortSignal,
): Promise<WeatherBundle> => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY
  if (!apiKey) {
    throw new WeatherServiceError('Missing VITE_WEATHER_API_KEY environment variable')
  }

  if (!query.trim()) {
    throw new WeatherServiceError('Please provide a city to search')
  }

  const unitParam = units === 'imperial' ? 'imperial' : 'metric'

  const currentUrl = endpoint('weather', {
    q: query,
    units: unitParam,
    appid: apiKey,
  })

  const forecastUrl = endpoint('forecast', {
    q: query,
    units: unitParam,
    appid: apiKey,
  })

  const [current, forecast] = await Promise.all([
    fetchJson<OpenWeatherCurrent>(currentUrl, signal),
    fetchJson<OpenWeatherForecast>(forecastUrl, signal),
  ])

  return {
    current: mapCurrentWeather(current),
    forecast: mapForecast(forecast),
  }
}
