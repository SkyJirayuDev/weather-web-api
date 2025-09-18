import { WeatherSummary, WeatherUnits } from '../types/weather'
import {
  formatDateTime,
  formatSpeed,
  formatTemperature,
  formatTime,
  formatVisibility,
} from '../utils/format'

type CurrentWeatherCardProps = {
  data: WeatherSummary
  units: WeatherUnits
}

export const CurrentWeatherCard = ({ data, units }: CurrentWeatherCardProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@2x.png`

  return (
    <section className="current-weather" aria-live="polite">
      <header className="current-header">
        <div>
          <p className="eyebrow">Current conditions</p>
          <h1>
            {data.locationName}, {data.country}
          </h1>
          <p className="timestamp">Updated {formatDateTime(data.observationTime, data.timezoneOffset)}</p>
        </div>
        <div className="temperature">
          <img src={iconUrl} alt={data.description} width={96} height={96} />
          <div>
            <strong>{formatTemperature(data.temperature, units)}</strong>
            <span>{data.description}</span>
          </div>
        </div>
      </header>

      <dl className="current-details">
        <div>
          <dt>Feels like</dt>
          <dd>{formatTemperature(data.feelsLike, units)}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{data.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{formatSpeed(data.windSpeed, units)}</dd>
        </div>
        <div>
          <dt>Pressure</dt>
          <dd>{data.pressure} hPa</dd>
        </div>
        <div>
          <dt>Visibility</dt>
          <dd>{formatVisibility(data.visibility)}</dd>
        </div>
        <div>
          <dt>Sunrise</dt>
          <dd>{formatTime(data.sunrise, data.timezoneOffset)}</dd>
        </div>
        <div>
          <dt>Sunset</dt>
          <dd>{formatTime(data.sunset, data.timezoneOffset)}</dd>
        </div>
      </dl>
    </section>
  )
}

export default CurrentWeatherCard
