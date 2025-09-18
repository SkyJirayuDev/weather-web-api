export const formatTemperature = (value: number, units: 'metric' | 'imperial') =>
  `${Math.round(value)}°${units === 'metric' ? 'C' : 'F'}`

export const formatSpeed = (value: number, units: 'metric' | 'imperial') => {
  if (!Number.isFinite(value)) {
    return '—'
  }
  const unitLabel = units === 'metric' ? 'm/s' : 'mph'
  return `${value.toFixed(1)} ${unitLabel}`
}

export const formatWindDirection = (degrees: number) => {
  if (!Number.isFinite(degrees)) {
    return '—'
  }
  const compass = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const normalized = ((Math.round(degrees / 45) % compass.length) + compass.length) % compass.length
  return compass[normalized]
}

export const formatVisibility = (meters: number) => {
  if (!Number.isFinite(meters)) {
    return '—'
  }
  const km = meters / 1000
  if (km >= 1) {
    return `${km.toFixed(1)} km`
  }
  return `${Math.round(meters)} m`
}

export const formatTime = (timestamp: number, timezoneOffset: number) => {
  const date = new Date((timestamp + timezoneOffset) * 1000)
  return date.toUTCString().slice(17, 22)
}

export const formatDateTime = (timestamp: number, timezoneOffset: number) => {
  const date = new Date((timestamp + timezoneOffset) * 1000)
  return date.toUTCString().slice(0, 22)
}
