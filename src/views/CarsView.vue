<script setup lang="ts">
import { ref, computed } from 'vue'
import CarCard from '../components/CarCard.vue'
import SearchFilters from '../components/SearchFilters.vue'
import EmptyState from '../components/EmptyState.vue'
import { useCarStore } from '../stores/carStore'

const carStore = useCarStore()

const searchQuery = ref('')
const maxPrice = ref(100000)
const minYear = ref(2000)

const filteredCars = computed(() => {
  return carStore.cars.filter((car) => {
    const matchesSearch =
      car.brand.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesPrice = car.price <= maxPrice.value
    const matchesYear = car.year >= minYear.value

    return matchesSearch && matchesPrice && matchesYear
  })
})
</script>

<template>
  <main>
    <h1>Ponuka automobilov</h1>

    <SearchFilters
      :search-query="searchQuery"
      :max-price="maxPrice"
      :min-year="minYear"
      @update:search-query="searchQuery = $event"
      @update:max-price="maxPrice = $event"
      @update:min-year="minYear = $event"
    />

    <div class="results-header">
      <h2>Výsledky vyhľadávania</h2>
      <span>{{ filteredCars.length }} automobilov</span>
    </div>

    <div v-if="filteredCars.length > 0">
      <CarCard v-for="car in filteredCars" :key="car.id" :car="car" />
    </div>

    <EmptyState
      v-else
      title="Žiadne autá sa nenašli"
      message="Skús upraviť vyhľadávanie alebo nastavené filtre."
    />
  </main>
</template>

<style scoped>
.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 35px;
  margin-bottom: 15px;
  gap: 12px;
}

.results-header h2 {
  font-size: 22px;
}

.results-header span {
  color: #555555;
  font-size: 14px;
}

@media (max-width: 750px) {
  .results-header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
