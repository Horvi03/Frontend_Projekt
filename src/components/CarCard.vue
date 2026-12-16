<script setup lang="ts">
import type { Car } from '../types/Car'
import { RouterLink } from 'vue-router'
import { useCarStore } from '../stores/carStore'

defineProps<{
  car: Car
}>()

const carStore = useCarStore()

function removeCar(id: number) {
  const confirmed = window.confirm('Naozaj chceš odstrániť tento automobil?')

  if (confirmed) {
    carStore.removeCar(id)
  }
}
</script>

<template>
  <article class="car-card">
    <img
      v-if="car.imageUrl"
      :src="car.imageUrl"
      :alt="`${car.brand} ${car.model}`"
      class="car-image"
    />

    <div v-else class="car-image-placeholder">
      <span>🚗</span>
      <p>Fotografia nie je dostupná</p>
    </div>

    <div class="car-header">
      <h2>{{ car.brand }} {{ car.model }}</h2>
      <span class="car-year">{{ car.year }}</span>
    </div>

    <p class="car-price">{{ car.price.toLocaleString('sk-SK') }} €</p>

    <div class="car-info">
      <span>{{ car.mileage.toLocaleString('sk-SK') }} km</span>
      <span>{{ car.fuel }}</span>
      <span>{{ car.transmission }}</span>
      <span>{{ car.power }} kW</span>
    </div>

    <p class="car-location">📍 {{ car.location }}</p>

    <div class="car-actions">
      <RouterLink :to="`/cars/${car.id}`"> Detail auta </RouterLink>

      <button @click="carStore.toggleFavorite(car.id)">
        {{ car.isFavorite ? 'Odobrať z obľúbených' : 'Pridať do obľúbených' }}
      </button>

      <button class="delete-button" @click="removeCar(car.id)">Odstrániť</button>
    </div>
  </article>
</template>

<style scoped>
.car-card {
  background: #ffffff;
  padding: 24px;
  margin: 20px 0;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 14px rgba(17, 17, 17, 0.06);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.car-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 22px rgba(17, 17, 17, 0.1);
}

.car-image {
  display: block;
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 20px;
}

.car-image-placeholder {
  width: 100%;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  border-radius: 10px;
  margin-bottom: 20px;
}

.car-image-placeholder span {
  font-size: 42px;
}

.car-image-placeholder p {
  color: #6b7280;
  font-size: 14px;
}

.car-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.car-header h2 {
  margin: 0;
  font-size: 23px;
}

.car-year {
  background: #e5fbff;
  color: #111111;
  padding: 6px 12px;
  border-radius: 20px;
  font-weight: bold;
}

.car-price {
  color: #111111;
  font-size: 27px;
  font-weight: bold;
  margin: 18px 0;
}

.car-info {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.car-info span {
  background: #f3f4f6;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 13px;
  color: #374151;
}

.car-location {
  color: #6b7280;
  margin: 18px 0;
}

.car-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.car-actions a {
  background: #00e5ff;
  color: #111111;
  padding: 11px 16px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: bold;
}

.car-actions button {
  padding: 11px 16px;
}

.car-actions .delete-button {
  background: #111111;
  color: #ffffff;
}

.car-actions .delete-button:hover {
  background: #333333;
}

@media (max-width: 500px) {
  .car-card {
    padding: 18px;
  }

  .car-header h2 {
    font-size: 19px;
  }

  .car-price {
    font-size: 23px;
  }

  .car-image {
    height: 210px;
  }
}
</style>
