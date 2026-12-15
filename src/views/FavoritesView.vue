<script setup lang="ts">
import { computed } from 'vue'
import { useCarStore } from '../stores/carStore'
import CarCard from '../components/CarCard.vue'

const carStore = useCarStore()

const favoriteCars = computed(() => {
  return carStore.cars.filter((car) => car.isFavorite)
})
</script>

<template>
  <main>
    <h1>Obľúbené autá</h1>

    <div v-if="favoriteCars.length > 0">
      <CarCard v-for="car in favoriteCars" :key="car.id" :car="car" />
    </div>

    <p v-else>Zatiaľ nemáš žiadne obľúbené autá.</p>
  </main>
</template>
