<script setup lang="ts">
import type { Car } from '../types/Car'
import { RouterLink } from 'vue-router'
import { useCarStore } from '../stores/carStore'

defineProps<{
  car: Car
}>()

const carStore = useCarStore()
</script>

<template>
  <article>
    <h2>{{ car.brand }} {{ car.model }}</h2>
    <p>Rok výroby: {{ car.year }}</p>
    <p>Cena: {{ car.price }} €</p>
    <p>Najazdené: {{ car.mileage }} km</p>
    <p>Palivo: {{ car.fuel }}</p>
    <p>Prevodovka: {{ car.transmission }}</p>
    <p>Lokalita: {{ car.location }}</p>

    <RouterLink :to="`/cars/${car.id}`"> Detail auta </RouterLink>

    <button @click="carStore.removeCar(car.id)">Odstrániť auto</button>

    <button @click="carStore.toggleFavorite(car.id)">
      {{ car.isFavorite ? 'Odobrať z obľúbených' : 'Pridať do obľúbených' }}
    </button>
  </article>
</template>
