import { WeatherUnits } from '../types/weather'

type UnitToggleProps = {
  units: WeatherUnits
  onChange: (units: WeatherUnits) => void
  disabled?: boolean
}

export const UnitToggle = ({ units, onChange, disabled = false }: UnitToggleProps) => {
  const handleClick = (next: WeatherUnits) => {
    if (disabled || next === units) {
      return
    }
    onChange(next)
  }

  return (
    <div className="unit-toggle" role="radiogroup" aria-label="Temperature units">
      <button
        type="button"
        role="radio"
        aria-checked={units === 'metric'}
        className={units === 'metric' ? 'toggle active' : 'toggle'}
        onClick={() => handleClick('metric')}
        disabled={disabled}
      >
        °C
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={units === 'imperial'}
        className={units === 'imperial' ? 'toggle active' : 'toggle'}
        onClick={() => handleClick('imperial')}
        disabled={disabled}
      >
        °F
      </button>
    </div>
  )
}

export default UnitToggle
