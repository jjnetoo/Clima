export type GeocodingResult = {
  name: string
  latitude: number
  longitude: number
  country_code: string
  timezone: string
}

export type GeocodingResponse = {
  results?: GeocodingResult[]
}

export type ForecastCurrent = {
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  wind_speed_10m: number
  wind_direction_10m: number
  precipitation_probability: number
  precipitation: number
  weather_code: number
}

export type ForecastUnits = {
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  wind_speed_10m: string
  wind_direction_10m: string
  precipitation_probability: string
  is_day?: string
  precipitation?: string
  weather_code?: string
}

export type ForecastResponse = {
  current?: ForecastCurrent
  current_units?: ForecastUnits
  timezone?: string
}

export type CombinedWeatherData = {
  city: GeocodingResult
  current: ForecastCurrent
  currentUnits: ForecastUnits
}
