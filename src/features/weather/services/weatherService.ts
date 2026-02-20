import type {
  GeoLocation,
  CurrentWeather,
  DailyForecast,
  HistoricalDay,
  WeatherData,
} from '../types'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive'

// --- Geocoding ---
export async function searchCities(query: string): Promise<GeoLocation[]> {
  if (!query || query.trim().length < 2) return []

  const params = new URLSearchParams({
    name: query.trim(),
    count: '8',
    language: 'es',
    format: 'json',
  })

  const response = await fetch(`${GEOCODING_URL}?${params}`)
  if (!response.ok) throw new Error('Error buscando ciudades')

  const data = await response.json()
  return (data.results ?? []) as GeoLocation[]
}

// --- Current + Forecast ---
export async function getCurrentAndForecast(
  latitude: number,
  longitude: number
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      'temperature_2m',
      'weather_code',
      'wind_speed_10m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'wind_speed_10m_max',
      'uv_index_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  })

  const response = await fetch(`${FORECAST_URL}?${params}`)
  if (!response.ok) throw new Error('Error obteniendo pronóstico')

  const data = await response.json()

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    weatherCode: data.current.weather_code,
    windSpeed: data.current.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    apparentTemperature: data.current.apparent_temperature,
    isDay: data.current.is_day === 1,
    time: data.current.time,
  }

  const forecast: DailyForecast[] = data.daily.time.map(
    (date: string, i: number) => ({
      date,
      temperatureMax: data.daily.temperature_2m_max[i],
      temperatureMin: data.daily.temperature_2m_min[i],
      weatherCode: data.daily.weather_code[i],
      precipitationSum: data.daily.precipitation_sum[i],
      windSpeedMax: data.daily.wind_speed_10m_max[i],
      uvIndexMax: data.daily.uv_index_max[i],
    })
  )

  return { current, forecast }
}

// --- Historical ---
export async function getHistoricalWeather(
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string
): Promise<HistoricalDay[]> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    start_date: startDate,
    end_date: endDate,
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'temperature_2m_mean',
      'precipitation_sum',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
  })

  const response = await fetch(`${ARCHIVE_URL}?${params}`)
  if (!response.ok) throw new Error('Error obteniendo datos históricos')

  const data = await response.json()

  return data.daily.time.map((date: string, i: number) => ({
    date,
    temperatureMax: data.daily.temperature_2m_max[i],
    temperatureMin: data.daily.temperature_2m_min[i],
    temperatureMean: data.daily.temperature_2m_mean[i],
    weatherCode: data.daily.weather_code[i],
    precipitationSum: data.daily.precipitation_sum[i],
    windSpeedMax: data.daily.wind_speed_10m_max[i],
  }))
}
