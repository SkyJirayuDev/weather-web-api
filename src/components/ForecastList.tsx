import { ForecastEntry, WeatherUnits } from '../types/weather'
import { formatTemperature, formatTime } from '../utils/format'

type ForecastListProps = {
  title?: string
  entries: ForecastEntry[]
  units: WeatherUnits
  timezoneOffset: number
}

export const ForecastList = ({ title = 'Next hours', entries, units, timezoneOffset }: ForecastListProps) => {
  if (!entries.length) {
    return null
  }

  return (
    <section className="forecast" aria-label="Upcoming forecast">
      <header className="forecast-header">
        <h2>{title}</h2>
        <p>3-hour intervals</p>
      </header>
      <ul className="forecast-list">
        {entries.map((entry) => {
          const iconUrl = `https://openweathermap.org/img/wn/${entry.icon}.png`
          return (
            <li key={entry.timestamp} className="forecast-card">
              <p className="forecast-time">{formatTime(entry.timestamp, timezoneOffset)}</p>
              <img src={iconUrl} alt={entry.description} width={48} height={48} />
              <p className="forecast-temp">{formatTemperature(entry.temperature, units)}</p>
              <p className="forecast-desc">{entry.description}</p>
              <p className="forecast-meta">
                Feels {formatTemperature(entry.feelsLike, units)} · Humidity {entry.humidity}% · Rain {Math.round((entry.precipitationChance ?? 0) * 100)}%
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default ForecastList
