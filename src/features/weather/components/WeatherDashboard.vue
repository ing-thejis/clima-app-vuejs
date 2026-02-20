<script setup lang="ts">
import { useWeather } from '../composables/useWeather'
import CitySearch from './CitySearch.vue'
import CurrentWeather from './CurrentWeather.vue'
import ForecastWeather from './ForecastWeather.vue'
import HistoricalWeather from './HistoricalWeather.vue'

const {
  currentWeather,
  futureForecast,
  historicalWeather,
  searchResults,
  loading,
  searchLoading,
  error,
  hasData,
  cityDisplayName,
  searchQuery,
  onSearchInput,
  onSelectCity,
  onClearSearch,
} = useWeather()
</script>

<template>
  <div class="min-h-screen">
    <!-- Header -->
    <header class="pt-12 pb-8 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl sm:text-5xl font-light tracking-tight mb-2">
          <span class="text-gradient">Clima</span>
          <span class="text-surface-200/40 font-extralight"> App</span>
        </h1>
        <p class="text-surface-200/40 text-sm mb-8">
          Clima actual, pronóstico y datos históricos
        </p>

        <!-- Search -->
        <CitySearch
          :model-value="searchQuery"
          :search-results="searchResults"
          :search-loading="searchLoading"
          @update:model-value="(v: string) => onSearchInput(v)"
          @search="onSearchInput"
          @select="onSelectCity"
          @clear="onClearSearch"
        />
      </div>
    </header>

    <!-- Main Content -->
    <main class="px-4 pb-16">
      <div class="max-w-4xl mx-auto space-y-6">
        <!-- Loading -->
        <div v-if="loading" class="flex flex-col items-center justify-center py-24 gap-4">
          <div class="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
          <p class="text-surface-200/50 text-sm">Cargando datos del clima...</p>
        </div>

        <!-- Error -->
        <div
          v-else-if="error"
          class="glass-card rounded-3xl p-8 text-center animate-fade-in"
        >
          <span class="text-4xl block mb-3">⚠️</span>
          <p class="text-red-400 font-medium">{{ error }}</p>
          <p class="text-surface-200/40 text-sm mt-2">Intenta buscar otra ciudad</p>
        </div>

        <!-- Weather Data -->
        <template v-else-if="hasData && currentWeather">
          <CurrentWeather
            :weather="currentWeather"
            :city-name="cityDisplayName"
          />

          <ForecastWeather
            v-if="futureForecast.length"
            :forecast="futureForecast"
          />

          <HistoricalWeather
            v-if="historicalWeather.length"
            :history="historicalWeather"
          />
        </template>

        <!-- Empty State -->
        <div v-else class="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
          <span class="text-6xl opacity-30">🌍</span>
          <p class="text-surface-200/30 text-lg font-light">Busca una ciudad para comenzar</p>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="pb-8 text-center">
      <p class="text-surface-200/20 text-xs">
        Datos de <a href="https://open-meteo.com/" target="_blank" class="hover:text-primary-400 transition-colors">Open-Meteo</a>
        · Vue 3 + TypeScript + Pinia
      </p>
    </footer>
  </div>
</template>
