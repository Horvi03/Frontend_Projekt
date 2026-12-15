<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCarStore } from '../stores/carStore'

const route = useRoute()
const carStore = useCarStore()

const car = computed(() => {
  return carStore.cars.find((car) => car.id === Number(route.params.id))
})
</script>

<template>
  <main>
    <div v-if="car">
      <h1>{{ car.brand }} {{ car.model }}</h1>

      <p>Rok výroby: {{ car.year }}</p>
      <p>Cena: {{ car.price }} €</p>
      <p>Najazdené: {{ car.mileage }} km</p>
      <p>Palivo: {{ car.fuel }}</p>
      <p>Prevodovka: {{ car.transmission }}</p>
      <p>Výkon: {{ car.power }} kW</p>
      <p>Lokalita: {{ car.location }}</p>
      <p>{{ car.description }}</p>
    </div>

    <div v-else>
      <h1>Auto sa nenašlo</h1>
    </div>
  </main>
</template>
