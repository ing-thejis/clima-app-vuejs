import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  GeoLocation,
  CurrentWeather,
  DailyForecast,
  HistoricalDay,
} from '../types'
import {
  searchCities as searchCitiesApi,
  getCurrentAndForecast,
  getHistoricalWeather,
} from '../services/weatherService'

export const useWeatherStore = defineStore('weather', () => {
  // --- State ---
  const selectedCity = ref<GeoLocation | null>(null)
  const currentWeather = ref<CurrentWeather | null>(null)
  const forecast = ref<DailyForecast[]>([])
  const historicalWeather = ref<HistoricalDay[]>([])
  const searchResults = ref<GeoLocation[]>([])
  const loading = ref(false)
  const searchLoading = ref(false)
  const error = ref<string | null>(null)

  // --- Getters ---
  const hasData = computed(() => currentWeather.value !== null)

  const cityDisplayName = computed(() => {
    if (!selectedCity.value) return ''
    const { name, admin1, country } = selectedCity.value
    return admin1 ? `${name}, ${admin1}, ${country}` : `${name}, ${country}`
  })

  const futureForecast = computed(() => {
    // Skip today (index 0), return days 1–6
    return forecast.value.slice(1)
  })

  // --- Actions ---
  async function searchCities(query: string): Promise<void> {
    if (!query || query.trim().length < 2) {
      searchResults.value = []
      return
    }

    searchLoading.value = true
    try {
      searchResults.value = await searchCitiesApi(query)
    } catch (e) {
      console.error('Error searching cities:', e)
      searchResults.value = []
    } finally {
      searchLoading.value = false
    }
  }

  async function selectCity(city: GeoLocation): Promise<void> {
    selectedCity.value = city
    searchResults.value = []
    loading.value = true
    error.value = null

    try {
      // Fetch current + forecast
      const weatherData = await getCurrentAndForecast(city.latitude, city.longitude)
      currentWeather.value = weatherData.current
      forecast.value = weatherData.forecast

      // Fetch historical (past 7 days)
      const today = new Date()
      const endDate = new Date(today)
      endDate.setDate(endDate.getDate() - 1) // yesterday
      const startDate = new Date(today)
      startDate.setDate(startDate.getDate() - 7)

      const formatDateStr = (d: Date): string => d.toISOString().split('T')[0]!
      historicalWeather.value = await getHistoricalWeather(
        city.latitude,
        city.longitude,
        formatDateStr(startDate),
        formatDateStr(endDate)
      )
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Error desconocido'
      console.error('Error fetching weather:', e)
    } finally {
      loading.value = false
    }
  }

  function clearData(): void {
    selectedCity.value = null
    currentWeather.value = null
    forecast.value = []
    historicalWeather.value = []
    searchResults.value = []
    error.value = null
  }

  return {
    // State
    selectedCity,
    currentWeather,
    forecast,
    historicalWeather,
    searchResults,
    loading,
    searchLoading,
    error,
    // Getters
    hasData,
    cityDisplayName,
    futureForecast,
    // Actions
    searchCities,
    selectCity,
    clearData,
  }
})
