<script setup lang="ts">
import { computed } from 'vue'
import type { HistoricalDay } from '../types'
import { getWeatherInfo, formatDate, formatTemp } from '../utils/weatherCodes'

const props = defineProps<{
  history: HistoricalDay[]
}>()

const tempRange = computed(() => {
  if (!props.history.length) return { min: 0, max: 40 }
  const allTemps = props.history.flatMap(d => [d.temperatureMax, d.temperatureMin])
  return {
    min: Math.min(...allTemps) - 2,
    max: Math.max(...allTemps) + 2,
  }
})

function barHeight(temp: number): string {
  const { min, max } = tempRange.value
  const pct = ((temp - min) / (max - min)) * 100
  return `${Math.max(pct, 8)}%`
}
</script>

<template>
  <div class="glass-card rounded-3xl p-8 animate-slide-up" style="animation-delay: 0.2s">
    <h2 class="text-lg font-medium text-surface-200/80 mb-5">Últimos 7 días</h2>

    <!-- Bar chart -->
    <div class="flex items-end gap-2 h-48 mb-4">
      <div
        v-for="day in history"
        :key="day.date"
        class="flex-1 flex flex-col items-center gap-1 h-full justify-end"
      >
        <!-- Bar -->
        <div class="w-full relative flex flex-col items-center justify-end flex-1">
          <!-- Max temp label -->
          <span class="text-[10px] text-surface-200/50 mb-1">{{ formatTemp(day.temperatureMax) }}</span>

          <!-- Bar segments -->
          <div class="w-full flex flex-col items-center gap-0.5">
            <div
              class="w-3/4 rounded-t-lg bg-gradient-to-t from-warm-500/60 to-warm-400/80 transition-all duration-500"
              :style="{ height: barHeight(day.temperatureMax) }"
            />
            <div
              class="w-3/4 rounded-b-lg bg-gradient-to-b from-primary-400/60 to-primary-500/80 transition-all duration-500"
              :style="{ height: barHeight(Math.abs(day.temperatureMin)) }"
            />
          </div>

          <!-- Min temp label -->
          <span class="text-[10px] text-surface-200/40 mt-1">{{ formatTemp(day.temperatureMin) }}</span>
        </div>
      </div>
    </div>

    <!-- Date labels -->
    <div class="flex gap-2">
      <div
        v-for="day in history"
        :key="'label-' + day.date"
        class="flex-1 text-center"
      >
        <span class="text-lg block mb-1">{{ getWeatherInfo(day.weatherCode).icon }}</span>
        <p class="text-[10px] text-surface-200/50 uppercase tracking-wider">
          {{ formatDate(day.date) }}
        </p>
      </div>
    </div>

    <!-- Detail table -->
    <div class="mt-6 space-y-2">
      <div
        v-for="day in history"
        :key="'detail-' + day.date"
        class="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-700/30 transition-colors text-sm"
      >
        <span class="text-base">{{ getWeatherInfo(day.weatherCode).icon }}</span>
        <span class="text-surface-200/60 w-24 text-xs">{{ formatDate(day.date) }}</span>
        <span class="text-surface-50 font-medium w-16 text-right">{{ formatTemp(day.temperatureMean) }}</span>
        <span class="text-surface-200/40 text-xs w-24 text-right">
          {{ formatTemp(day.temperatureMin) }} / {{ formatTemp(day.temperatureMax) }}
        </span>
        <span
          v-if="day.precipitationSum > 0"
          class="text-accent-400/70 text-xs ml-auto"
        >
          💧 {{ day.precipitationSum.toFixed(1) }}mm
        </span>
      </div>
    </div>
  </div>
</template>
