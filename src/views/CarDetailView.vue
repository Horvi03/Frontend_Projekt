<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCarStore } from '../stores/carStore'

const route = useRoute()
const router = useRouter()
const carStore = useCarStore()

const car = computed(() => {
  return carStore.cars.find((car) => car.id === Number(route.params.id))
})

function removeCar() {
  if (car.value) {
    carStore.removeCar(car.value.id)
    router.push('/cars')
  }
}

function toggleFavorite() {
  if (car.value) {
    carStore.toggleFavorite(car.value.id)
  }
}
</script>

<template>
  <main>
    <div v-if="car">
      <h1>{{ car.brand }} {{ car.model }}</h1>

      <p>Rok výroby: {{ car.year }}</p>
      <p>Cena: {{ car.price.toLocaleString('sk-SK') }} €</p>
      <p>Najazdené: {{ car.mileage.toLocaleString('sk-SK') }} km</p>
      <p>Palivo: {{ car.fuel }}</p>
      <p>Prevodovka: {{ car.transmission }}</p>
      <p>Výkon: {{ car.power }} kW</p>
      <p>Lokalita: {{ car.location }}</p>
      <p>{{ car.description }}</p>

      <div class="car-actions">
        <button @click="toggleFavorite">
          {{ car.isFavorite ? 'Odobrať z obľúbených' : 'Pridať do obľúbených' }}
        </button>

        <button @click="removeCar">Odstrániť automobil</button>
      </div>
    </div>

    <div v-else>
      <h1>Auto sa nenašlo</h1>
      <RouterLink to="/cars">Späť na ponuku áut</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.car-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
