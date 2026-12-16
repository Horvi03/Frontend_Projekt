<script setup lang="ts">
import { computed } from 'vue'
import { useCarStore } from '../stores/carStore'
import CarCard from '../components/CarCard.vue'

const carStore = useCarStore()

const latestCars = computed(() => {
  return [...carStore.cars].reverse().slice(0, 3)
})
</script>

<template>
  <main>
    <section class="hero">
      <p class="subtitle">VITAJTE V AUTObAZARE</p>

      <h1>
        Nájdite svoje
        <span>vysnívané auto</span>
      </h1>

      <p class="description">
        Objavte širokú ponuku automobilov na jednom mieste. Jednoducho, rýchlo a prehľadne.
      </p>

      <RouterLink to="/cars" class="hero-button"> Prezrieť ponuku áut </RouterLink>
    </section>

    <section class="latest">
      <div class="section-heading">
        <h2>Najnovšie pridané autá</h2>
        <RouterLink to="/cars">Zobraziť všetky autá →</RouterLink>
      </div>

      <div v-if="latestCars.length > 0">
        <CarCard v-for="car in latestCars" :key="car.id" :car="car" />
      </div>

      <div v-else class="empty-state">
        <h3>Zatiaľ tu nemáme žiadne autá</h3>
        <p>Buď prvý a pridaj svoj automobil do ponuky.</p>

        <RouterLink to="/add-car" class="add-button"> Pridať prvý inzerát </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  background: #111111;
  color: #ffffff;
  padding: 65px 45px;
  border-radius: 18px;
  margin-bottom: 50px;
}

.subtitle {
  color: #00e5ff;
  font-weight: bold;
  letter-spacing: 3px;
  font-size: 13px;
}

.hero h1 {
  color: #ffffff;
  font-size: 46px;
  line-height: 1.2;
  margin: 20px 0;
  max-width: 650px;
}

.hero h1 span {
  color: #00e5ff;
}

.description {
  color: #d1d5db;
  font-size: 17px;
  max-width: 550px;
  margin-bottom: 30px;
}

.hero-button,
.add-button {
  display: inline-block;
  background: #00e5ff;
  color: #111111;
  padding: 14px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: background 0.2s ease;
}

.hero-button:hover,
.add-button:hover {
  background: #00bfd6;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.section-heading h2 {
  font-size: 25px;
}

.section-heading a {
  color: #111111;
  font-weight: bold;
  text-decoration: none;
}

.section-heading a:hover {
  color: #00aabb;
}

.empty-state {
  text-align: center;
  background: #ffffff;
  padding: 35px 20px;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
}

.empty-state p {
  margin-bottom: 22px;
}

@media (max-width: 600px) {
  .hero {
    padding: 40px 24px;
  }

  .hero h1 {
    font-size: 34px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
