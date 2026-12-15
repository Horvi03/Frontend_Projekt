<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCarStore } from '../stores/carStore'

const router = useRouter()
const carStore = useCarStore()

const brand = ref('')
const model = ref('')
const year = ref(2020)
const price = ref(0)
const mileage = ref(0)
const fuel = ref('Benzín')
const transmission = ref('Manuálna')
const power = ref(0)
const location = ref('')
const description = ref('')

function addCar() {
  carStore.addCar({
    brand: brand.value,
    model: model.value,
    year: year.value,
    price: price.value,
    mileage: mileage.value,
    fuel: fuel.value,
    transmission: transmission.value,
    power: power.value,
    location: location.value,
    description: description.value,
  })

  router.push('/cars')
}
</script>

<template>
  <main>
    <h1>Pridať inzerát</h1>

    <form @submit.prevent="addCar">
      <label>Značka</label>
      <input v-model="brand" type="text" required />

      <label>Model</label>
      <input v-model="model" type="text" required />

      <label>Rok výroby</label>
      <input v-model.number="year" type="number" required />

      <label>Cena (€)</label>
      <input v-model.number="price" type="number" required />

      <label>Najazdené kilometre</label>
      <input v-model.number="mileage" type="number" required />

      <label>Palivo</label>
      <select v-model="fuel">
        <option>Benzín</option>
        <option>Diesel</option>
        <option>Hybrid</option>
        <option>Elektro</option>
      </select>

      <label>Prevodovka</label>
      <select v-model="transmission">
        <option>Manuálna</option>
        <option>Automatická</option>
      </select>

      <label>Výkon (kW)</label>
      <input v-model.number="power" type="number" required />

      <label>Lokalita</label>
      <input v-model="location" type="text" required />

      <label>Popis</label>
      <textarea v-model="description" required></textarea>

      <button type="submit">Pridať auto</button>
    </form>
  </main>
</template>
