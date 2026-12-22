import type {
  CombinedWeatherData,
  ForecastCurrent,
  ForecastResponse,
  ForecastUnits,
  GeocodingResponse,
  GeocodingResult,
} from '../types/weather'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isValidString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function parseGeocodingResult(value: unknown): GeocodingResult | null {
  if (!isRecord(value)) return null

  const { name, latitude, longitude, country_code, timezone } = value

  if (
    !isValidString(name) ||
    !isFiniteNumber(latitude) ||
    !isFiniteNumber(longitude) ||
    !isValidString(country_code) ||
    !isValidString(timezone)
  ) {
    return null
  }

  return {
    name: name.trim(),
    latitude,
    longitude,
    country_code,
    timezone,
  }
}

export async function searchCity(cityName: string): Promise<GeocodingResult | null> {
  if (typeof cityName !== 'string' || cityName.trim().length === 0) {
    return null
  }

  const params = new URLSearchParams({
    name: cityName.trim(),
    count: '1',
    language: 'pt',
    format: 'json',
  })

  try {
    const response = await fetch(`${GEOCODING_URL}?${params.toString()}`)
    if (!response.ok) return null

    const data: unknown = await response.json()
    if (!isRecord(data)) return null

    const parsedData = data as GeocodingResponse
    if (!Array.isArray(parsedData.results) || parsedData.results.length === 0) {
      return null
    }

    return parseGeocodingResult(parsedData.results[0])
  } catch {
    return null
  }
}

function parseForecastCurrent(value: unknown): ForecastCurrent | null {
  if (!isRecord(value)) return null

  const requiredNumbers = [
    value.temperature_2m,
    value.relative_humidity_2m,
    value.apparent_temperature,
    value.is_day,
    value.wind_speed_10m,
    value.wind_direction_10m,
    value.precipitation_probability,
  ]

  if (requiredNumbers.some((item) => !isFiniteNumber(item))) return null

  return {
    temperature_2m: value.temperature_2m as number,
    relative_humidity_2m: value.relative_humidity_2m as number,
    apparent_temperature: value.apparent_temperature as number,
    is_day: value.is_day as number,
    wind_speed_10m: value.wind_speed_10m as number,
    wind_direction_10m: value.wind_direction_10m as number,
    precipitation_probability: value.precipitation_probability as number,
    precipitation: isFiniteNumber(value.precipitation) ? value.precipitation : 0,
    weather_code: isFiniteNumber(value.weather_code) ? value.weather_code : -1,
  }
}

function parseForecastUnits(value: unknown): ForecastUnits | null {
  if (!isRecord(value)) return null

  const unitNames = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'wind_speed_10m',
    'wind_direction_10m',
    'precipitation_probability',
  ] as const

  if (unitNames.some((name) => !isValidString(value[name]))) return null

  return {
    temperature_2m: value.temperature_2m as string,
    relative_humidity_2m: value.relative_humidity_2m as string,
    apparent_temperature: value.apparent_temperature as string,
    is_day: value.is_day as string,
    wind_speed_10m: value.wind_speed_10m as string,
    wind_direction_10m: value.wind_direction_10m as string,
    precipitation_probability: value.precipitation_probability as string,
    precipitation: isValidString(value.precipitation) ? value.precipitation : '',
    weather_code: isValidString(value.weather_code) ? value.weather_code : '',
  }
}

export async function getWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<ForecastResponse | null> {
  if (
    !isFiniteNumber(latitude) ||
    !isFiniteNumber(longitude) ||
    !isValidString(timezone)
  ) {
    return null
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return null
  }

  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      'precipitation_probability',
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'wind_speed_10m',
      'wind_direction_10m',
      'precipitation',
      'weather_code',
    ].join(','),
    timezone: timezone.trim(),
  })

  try {
    const response = await fetch(`${FORECAST_URL}?${params.toString()}`)
    if (!response.ok) return null

    const data: unknown = await response.json()
    if (!isRecord(data)) return null

    const current = parseForecastCurrent(data.current)
    const currentUnits = parseForecastUnits(data.current_units)
    if (!current || !currentUnits) return null

    return {
      current,
      current_units: currentUnits,
      timezone: isValidString(data.timezone) ? data.timezone : timezone,
    }
  } catch {
    return null
  }
}

export async function searchWeather(cityName: string): Promise<CombinedWeatherData | null> {
  const city = await searchCity(cityName)
  if (!city) return null

  const weather = await getWeather(city.latitude, city.longitude, city.timezone)
  if (!weather?.current || !weather.current_units) return null

  return {
    city,
    current: weather.current,
    currentUnits: weather.current_units,
  }
}
