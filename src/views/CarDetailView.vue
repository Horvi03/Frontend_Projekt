<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useCarStore } from '../stores/carStore'

const route = useRoute()
const router = useRouter()
const carStore = useCarStore()

const car = computed(() => {
  return carStore.cars.find((car) => car.id === Number(route.params.id))
})

function removeCar() {
  if (car.value) {
    const confirmed = window.confirm('Naozaj chceš odstrániť tento automobil?')

    if (confirmed) {
      carStore.removeCar(car.value.id)
      router.push('/cars')
    }
  }
}

function toggleFavorite() {
  if (car.value) {
    carStore.toggleFavorite(car.value.id)
  }
}
</script>

<template>
  <main class="detail-page">
    <div v-if="car" class="car-detail">
      <div class="detail-header">
        <div>
          <span class="detail-label">DETAIL AUTOMOBILU</span>
          <h1>{{ car.brand }} {{ car.model }}</h1>
          <p class="car-location">📍 {{ car.location }}</p>
        </div>

        <div class="price-box">
          <span>Cena automobilu</span>
          <strong>{{ car.price.toLocaleString('sk-SK') }} €</strong>
        </div>
      </div>

      <img
        v-if="car.imageUrl"
        :src="car.imageUrl"
        :alt="`${car.brand} ${car.model}`"
        class="detail-image"
      />

      <div v-else class="image-placeholder">
        <span>🚗</span>
        <p>Fotografia automobilu nie je dostupná.</p>
      </div>

      <div class="detail-divider"></div>

      <section class="technical-section">
        <h2>Technické informácie</h2>

        <div class="details-grid">
          <div class="detail-item">
            <span>Rok výroby</span>
            <strong>{{ car.year }}</strong>
          </div>

          <div class="detail-item">
            <span>Najazdené kilometre</span>
            <strong>{{ car.mileage.toLocaleString('sk-SK') }} km</strong>
          </div>

          <div class="detail-item">
            <span>Palivo</span>
            <strong>{{ car.fuel }}</strong>
          </div>

          <div class="detail-item">
            <span>Prevodovka</span>
            <strong>{{ car.transmission }}</strong>
          </div>

          <div class="detail-item">
            <span>Výkon</span>
            <strong>{{ car.power }} kW</strong>
          </div>

          <div class="detail-item">
            <span>Lokalita</span>
            <strong>{{ car.location }}</strong>
          </div>
        </div>
      </section>

      <section v-if="car.description" class="description-section">
        <h2>Popis automobilu</h2>
        <p>{{ car.description }}</p>
      </section>

      <div class="car-actions">
        <button class="favorite-button" @click="toggleFavorite">
          {{ car.isFavorite ? 'Odobrať z obľúbených' : 'Pridať do obľúbených' }}
        </button>

        <button class="delete-button" @click="removeCar">Odstrániť automobil</button>

        <RouterLink to="/cars" class="back-button"> Späť na ponuku </RouterLink>
      </div>
    </div>

    <div v-else class="not-found">
      <div class="not-found-icon">🚗</div>
      <h1>Auto sa nenašlo</h1>
      <p>Požadovaný automobil už neexistuje alebo bol odstránený.</p>
      <RouterLink to="/cars">Späť na ponuku áut</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.detail-page {
  max-width: 1000px;
}

.car-detail {
  background: #ffffff;
  padding: 40px;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 5px 20px rgba(17, 17, 17, 0.05);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  flex-wrap: wrap;
}

.detail-label {
  display: inline-block;
  color: #009eaf;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}

.detail-header h1 {
  margin: 0 0 12px;
  font-size: 34px;
}

.car-location {
  color: #6b7280;
  margin: 0;
}

.price-box {
  background: #e8fcff;
  padding: 20px 25px;
  border-radius: 12px;
  min-width: 190px;
}

.price-box span {
  display: block;
  color: #555555;
  font-size: 13px;
  margin-bottom: 8px;
}

.price-box strong {
  font-size: 25px;
  color: #111111;
}

.detail-image {
  display: block;
  width: 100%;
  max-height: 480px;
  object-fit: cover;
  border-radius: 12px;
  margin-top: 30px;
}

.image-placeholder {
  width: 100%;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  border-radius: 12px;
  margin-top: 30px;
}

.image-placeholder span {
  font-size: 48px;
}

.image-placeholder p {
  color: #6b7280;
}

.detail-divider {
  height: 2px;
  background: #00e5ff;
  margin: 30px 0;
}

.technical-section h2,
.description-section h2 {
  font-size: 21px;
  margin: 0 0 20px;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.detail-item {
  background: #f5f7f8;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.detail-item span {
  display: block;
  color: #6b7280;
  font-size: 13px;
  margin-bottom: 9px;
}

.detail-item strong {
  color: #111111;
  font-size: 16px;
}

.description-section {
  margin-top: 30px;
}

.description-section p {
  background: #f5f7f8;
  padding: 20px;
  border-radius: 10px;
  margin: 0;
}

.car-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.car-actions button,
.back-button {
  padding: 13px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.favorite-button {
  background: #00e5ff;
  color: #111111;
}

.favorite-button:hover {
  background: #00bfd6;
}

.delete-button {
  background: #111111;
  color: #ffffff;
}

.delete-button:hover {
  background: #333333;
}

.back-button {
  display: inline-flex;
  align-items: center;
  background: #e5e7eb;
  color: #111111;
}

.back-button:hover {
  background: #d1d5db;
}

.not-found {
  background: #ffffff;
  padding: 55px 25px;
  border-radius: 16px;
  text-align: center;
  border: 1px solid #e5e7eb;
}

.not-found-icon {
  font-size: 45px;
  margin-bottom: 15px;
}

.not-found h1 {
  margin-bottom: 10px;
}

.not-found a {
  display: inline-block;
  margin-top: 15px;
  padding: 12px 20px;
  background: #00e5ff;
  color: #111111;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
}

@media (max-width: 700px) {
  .car-detail {
    padding: 22px;
  }

  .detail-header h1 {
    font-size: 27px;
  }

  .details-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .price-box {
    width: 100%;
  }

  .car-actions {
    flex-direction: column;
  }

  .car-actions button,
  .back-button {
    justify-content: center;
    text-align: center;
  }
}

@media (max-width: 420px) {
  .details-grid {
    grid-template-columns: 1fr;
  }
}
</style>
