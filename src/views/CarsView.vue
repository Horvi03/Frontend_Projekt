<script setup lang="ts">
import CarCard from '../components/CarCard.vue'
import { useCarStore } from '../stores/carStore'

const carStore = useCarStore()
</script>

<template>
  <main>
    <h1>Ponuka automobilov</h1>

    <div>
      <CarCard v-for="car in carStore.cars" :key="car.id" :car="car" />
    </div>
  </main>
</template>
