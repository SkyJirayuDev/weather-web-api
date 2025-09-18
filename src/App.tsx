import './App.css'

import CurrentWeatherCard from './components/CurrentWeatherCard'
import ForecastList from './components/ForecastList'
import SearchForm from './components/SearchForm'
import StatusBanner from './components/StatusBanner'
import UnitToggle from './components/UnitToggle'
import { useWeather } from './hooks/useWeather'

function App() {
  const weather = useWeather() // centralised hook keeps weather data, status, and loading flags in sync

  return (
    <div className="app">
      <div className="weather-app">
        <header className="top-bar">
          <div className="brand">
            <span className="logo">SkyWeatherMap</span>
            <p>Your quick glance at global skies.</p>
          </div>
          <UnitToggle units={weather.units} onChange={weather.setUnits} disabled={weather.isLoading} />
        </header>

        <SearchForm
          defaultValue={weather.lastQuery ?? 'Bangkok'}
          onSearch={weather.search}
          loading={weather.isLoading}
        />

        {weather.status === 'idle' ? (
          <StatusBanner message="Search for any city to see live weather conditions." />
        ) : null}

        {weather.error ? (
          <StatusBanner
            tone="error"
            message={weather.error}
            actionLabel="Try again"
            onAction={weather.reload}
            busy={weather.isLoading}
          />
        ) : null}

        {weather.hasData && weather.current ? (
          <div className="weather-grid">
            <CurrentWeatherCard
              key={`current-${weather.current.locationName}-${weather.units}`}
              data={weather.current}
              units={weather.units}
            />
            <ForecastList
              key={`forecast-${weather.current.locationName}-${weather.units}`}
              entries={weather.forecast}
              units={weather.units}
              timezoneOffset={weather.current.timezoneOffset}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default App
