<script setup lang="ts">
import type { CurrentWeather } from '../types'
import { getWeatherInfo, formatTemp } from '../utils/weatherCodes'
import { computed } from 'vue'

const props = defineProps<{
  weather: CurrentWeather
  cityName: string
}>()

const weatherInfo = computed(() => getWeatherInfo(props.weather.weatherCode))
</script>

<template>
  <div class="glass-card rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="flex items-center justify-between mb-2">
      <div>
        <h2 class="text-lg font-medium text-surface-200/80">Clima actual</h2>
        <p class="text-sm text-surface-200/50 mt-0.5">{{ cityName }}</p>
      </div>
      <span class="text-xs text-surface-200/40 tabular-nums">
        {{ new Date(weather.time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }}
      </span>
    </div>

    <!-- Main Temperature -->
    <div class="flex items-center gap-6 my-6">
      <span class="text-7xl leading-none">{{ weatherInfo.icon }}</span>
      <div>
        <p class="text-7xl font-extralight tracking-tight text-gradient leading-none">
          {{ formatTemp(weather.temperature) }}
        </p>
        <p class="text-base text-surface-200/70 mt-2">{{ weatherInfo.description }}</p>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-3 gap-4 mt-6">
      <div class="glass-light rounded-xl p-4 text-center">
        <p class="text-xs text-surface-200/50 uppercase tracking-wider mb-1">Sensación</p>
        <p class="text-xl font-light text-warm-400">{{ formatTemp(weather.apparentTemperature) }}</p>
      </div>
      <div class="glass-light rounded-xl p-4 text-center">
        <p class="text-xs text-surface-200/50 uppercase tracking-wider mb-1">Humedad</p>
        <p class="text-xl font-light text-accent-400">{{ weather.humidity }}<span class="text-sm">%</span></p>
      </div>
      <div class="glass-light rounded-xl p-4 text-center">
        <p class="text-xs text-surface-200/50 uppercase tracking-wider mb-1">Viento</p>
        <p class="text-xl font-light text-primary-300">{{ Math.round(weather.windSpeed) }} <span class="text-sm">km/h</span></p>
      </div>
    </div>
  </div>
</template>
