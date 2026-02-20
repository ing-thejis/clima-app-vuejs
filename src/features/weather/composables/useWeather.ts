import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useWeatherStore } from '../stores/weatherStore'
import type { GeoLocation } from '../types'

export function useWeather() {
  const store = useWeatherStore()

  const {
    selectedCity,
    currentWeather,
    forecast,
    historicalWeather,
    searchResults,
    loading,
    searchLoading,
    error,
    hasData,
    cityDisplayName,
    futureForecast,
  } = storeToRefs(store)

  // --- Debounced City Search ---
  const searchQuery = ref('')
  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  function onSearchInput(query: string): void {
    searchQuery.value = query
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      store.searchCities(query)
    }, 350)
  }

  function onSelectCity(city: GeoLocation): void {
    searchQuery.value = city.name
    store.selectCity(city)
  }

  function onClearSearch(): void {
    searchQuery.value = ''
    store.clearData()
  }

  return {
    // Reactive state from store
    selectedCity,
    currentWeather,
    forecast,
    historicalWeather,
    searchResults,
    loading,
    searchLoading,
    error,
    hasData,
    cityDisplayName,
    futureForecast,
    // Local state
    searchQuery,
    // Methods
    onSearchInput,
    onSelectCity,
    onClearSearch,
  }
}
