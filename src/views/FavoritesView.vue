<script setup lang="ts">
import { computed } from 'vue'
import { useCarStore } from '../stores/carStore'
import CarCard from '../components/CarCard.vue'
import EmptyState from '../components/EmptyState.vue'

const carStore = useCarStore()

const favoriteCars = computed(() => {
  return carStore.cars.filter((car) => car.isFavorite)
})

const favoritesCount = computed(() => {
  return favoriteCars.value.length
})
</script>

<template>
  <main>
    <h1>Obľúbené autá</h1>

    <p>
      Počet obľúbených automobilov:
      <strong>{{ favoritesCount }}</strong>
    </p>

    <div v-if="favoriteCars.length > 0">
      <CarCard v-for="car in favoriteCars" :key="car.id" :car="car" />
    </div>

    <EmptyState
      v-else
      title="Zatiaľ nemáš žiadne obľúbené autá"
      message="Pridaj si automobil medzi obľúbené a nájdeš ho tu."
      link-text="Prezrieť ponuku automobilov"
      link-to="/cars"
    />
  </main>
</template>

<style scoped>
h1,
main > p {
  text-align: center;
}
</style>
