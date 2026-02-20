<script setup lang="ts">
import { ref, computed } from 'vue'
import type { GeoLocation } from '../types'

const props = defineProps<{
  searchResults: GeoLocation[]
  searchLoading: boolean
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  search: [query: string]
  select: [city: GeoLocation]
  clear: []
}>()

const isFocused = ref(false)

const showDropdown = computed(
  () => isFocused.value && (props.searchResults.length > 0 || props.searchLoading)
)

function onInput(event: InputEvent) {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', value)
  emit('search', value)
}

function onSelect(city: GeoLocation) {
  emit('select', city)
  isFocused.value = false
}

function onClear() {
  emit('update:modelValue', '')
  emit('clear')
}

function onBlur() {
  // Delay to allow click on dropdown item
  setTimeout(() => {
    isFocused.value = false
  }, 200)
}


</script>

<template>
  <div class="relative w-full max-w-lg mx-auto">
    <label for="city-search" class="relative">
      <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xl pointer-events-none">
        🔍
      </span>
      <input
        id="city-search"
        :value="modelValue"
        type="text"
        placeholder="Buscar ciudad..."
        class="w-full pl-12 pr-12 py-4 rounded-2xl glass text-base text-surface-50 placeholder-surface-200/50
               focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400/30
               transition-all duration-300"
        @input="onInput"
        @focus="isFocused = true"
        @blur="onBlur"
      />
      <button
        v-if="modelValue"
        class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center
               rounded-full hover:bg-surface-700/60 text-surface-200 transition-colors cursor-pointer"
        @click="onClear"
      >
        ✕
      </button>
    </label>

    <!-- Dropdown -->
    <Transition name="dropdown">
      <div
        v-if="showDropdown"
        class="absolute z-50 mt-2 w-full rounded-xl glass-card overflow-hidden"
      >
        <!-- Loading -->
        <div v-if="searchLoading" class="px-4 py-3 text-sm text-surface-200 flex items-center gap-2">
          <span class="inline-block w-4 h-4 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
          Buscando...
        </div>

        <!-- Results -->
        <button
          v-for="city in searchResults"
          :key="city.id"
          class="w-full px-4 py-3 text-left text-sm hover:bg-primary-500/15 transition-colors
                 flex items-center gap-3 border-b border-surface-700/30 last:border-b-0 cursor-pointer"
          @mousedown.prevent
          @click="onSelect(city)"
        >
          <span class="text-lg">📍</span>
          <div>
            <p class="text-surface-50 font-medium">{{ city.name }}</p>
            <p class="text-surface-200/70 text-xs">
              {{ city.admin1 ? `${city.admin1}, ` : '' }}{{ city.country }}
              <span class="uppercase text-[10px] ml-1 text-primary-300/60">{{ city.country_code }}</span>
            </p>
          </div>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
