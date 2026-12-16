<script setup lang="ts">
import { computed } from 'vue'
import { useCarStore } from '../stores/carStore'
import CarCard from '../components/CarCard.vue'
import EmptyState from '../components/EmptyState.vue'

const carStore = useCarStore()

const carsCount = computed(() => {
  return carStore.cars.length
})
</script>

<template>
  <main>
    <h1>Moje inzeráty</h1>

    <p class="cars-count">
      Počet mojich inzerátov: <strong>{{ carsCount }}</strong>
    </p>

    <div v-if="carsCount > 0">
      <CarCard v-for="car in carStore.cars" :key="car.id" :car="car" />
    </div>

    <EmptyState
      v-else
      title="Zatiaľ nemáš žiadne inzeráty"
      message="Pridaj svoj prvý automobil do ponuky."
      link-text="Pridať prvý inzerát"
      link-to="/add-car"
    />
  </main>
</template>

<style scoped>
h1,
.cars-count {
  text-align: center;
}
</style>
