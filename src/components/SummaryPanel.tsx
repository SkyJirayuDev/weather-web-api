import { ForecastEntry, WeatherUnits } from '../types/weather'
import { formatTemperature, formatTime } from '../utils/format'

type SummaryPanelProps = {
  entries: ForecastEntry[]
  units: WeatherUnits
  timezoneOffset: number
  title?: string
  subtitle?: string
}

const LABELS = ['Summary', 'Hourly', 'More details']

const SummaryPanel = ({ entries, units, timezoneOffset, title = 'Summary', subtitle }: SummaryPanelProps) => {
  if (!entries.length) {
    return null
  }

  const items = entries.slice(0, 6)

  return (
    <section className="summary-panel" aria-label="Forecast summary">
      <header className="summary-header">
        <div className="summary-heading">
          <h2>{title}</h2>
          {subtitle ? <span className="summary-sub">{subtitle}</span> : null}
        </div>
        <nav aria-label="Summary view tabs">
          <ul>
            {LABELS.map((label, index) => (
              <li key={label}>
                <button type="button" className={`summary-tab${index === 0 ? ' active' : ''}`} disabled={index !== 0}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="summary-body">
        <div className="summary-chart" aria-hidden="true">
          <div className="chart-wave" />
        </div>
        <div className="summary-grid">
          {items.map((item) => (
            <div key={item.timestamp} className="summary-item">
              <p className="summary-time">{formatTime(item.timestamp, timezoneOffset)}</p>
              <img
                src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
                alt={item.description}
                width={48}
                height={48}
              />
              <p className="summary-temp">{formatTemperature(item.temperature, units)}</p>
              <p className="summary-meta">Rain {Math.round((item.precipitationChance ?? 0) * 100)}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SummaryPanel
