// --- Geocoding ---
export interface GeoLocation {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  country_code: string
  admin1?: string
}

// --- Current Weather ---
export interface CurrentWeather {
  temperature: number
  weatherCode: number
  windSpeed: number
  humidity: number
  apparentTemperature: number
  isDay: boolean
  time: string
}

// --- Daily Forecast (future) ---
export interface DailyForecast {
  date: string
  temperatureMax: number
  temperatureMin: number
  weatherCode: number
  precipitationSum: number
  windSpeedMax: number
  uvIndexMax: number
}

// --- Historical Day (past) ---
export interface HistoricalDay {
  date: string
  temperatureMax: number
  temperatureMin: number
  temperatureMean: number
  weatherCode: number
  precipitationSum: number
  windSpeedMax: number
}

// --- Weather Data aggregate ---
export interface WeatherData {
  current: CurrentWeather
  forecast: DailyForecast[]
}

// --- Store State ---
export interface WeatherState {
  selectedCity: GeoLocation | null
  currentWeather: CurrentWeather | null
  forecast: DailyForecast[]
  historicalWeather: HistoricalDay[]
  searchResults: GeoLocation[]
  loading: boolean
  searchLoading: boolean
  error: string | null
}
