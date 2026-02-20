<script setup lang="ts">
import type { DailyForecast } from '../types'
import { getWeatherInfo, formatDate, formatTemp } from '../utils/weatherCodes'

defineProps<{
  forecast: DailyForecast[]
}>()
</script>

<template>
  <div class="glass-card rounded-3xl p-8 animate-slide-up" style="animation-delay: 0.1s">
    <h2 class="text-lg font-medium text-surface-200/80 mb-5">Próximos días</h2>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div
        v-for="(day, index) in forecast"
        :key="day.date"
        class="glass-light rounded-2xl p-4 text-center hover:bg-primary-500/10
               transition-all duration-300 hover:scale-[1.03]"
        :style="{ animationDelay: `${index * 0.05}s` }"
      >
        <!-- Day Name -->
        <p class="text-xs font-medium text-surface-200/60 uppercase tracking-wider mb-3">
          {{ formatDate(day.date) }}
        </p>

        <!-- Icon -->
        <span class="text-3xl block mb-3">{{ getWeatherInfo(day.weatherCode).icon }}</span>

        <!-- Temps -->
        <div class="flex justify-center gap-2 text-sm">
          <span class="text-surface-50 font-medium">{{ formatTemp(day.temperatureMax) }}</span>
          <span class="text-surface-200/40">{{ formatTemp(day.temperatureMin) }}</span>
        </div>

        <!-- Precipitation -->
        <div v-if="day.precipitationSum > 0" class="mt-2">
          <p class="text-[10px] text-accent-400/80">
            💧 {{ day.precipitationSum.toFixed(1) }}mm
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
