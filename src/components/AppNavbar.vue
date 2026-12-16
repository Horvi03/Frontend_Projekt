<script setup lang="ts">
import { computed } from 'vue'
import { useCarStore } from '../stores/carStore'

const carStore = useCarStore()

const favoritesCount = computed(() => {
  return carStore.cars.filter((car) => car.isFavorite).length
})
</script>

<template>
  <header class="navbar">
    <nav class="navbar-container">
      <RouterLink to="/" class="logo"> Auto<span>Bazar</span> </RouterLink>

      <div class="nav-links">
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/cars">Ponuka áut</RouterLink>
        <RouterLink to="/add-car">Pridať inzerát</RouterLink>

        <RouterLink to="/favorites"> Obľúbené ({{ favoritesCount }}) </RouterLink>

        <RouterLink to="/my-listings">Moje inzeráty</RouterLink>
        <RouterLink to="/contact">Kontakt</RouterLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  background-color: #111111;
  color: #ffffff;
  padding: 18px 40px;
  box-shadow: 0 3px 12px rgba(0, 229, 255, 0.08);
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.logo {
  color: #ffffff;
  font-size: 26px;
  font-weight: bold;
  text-decoration: none;
  white-space: nowrap;
  letter-spacing: -0.5px;
}

.logo span {
  color: #00e5ff;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.nav-links a {
  color: #e5e5e5;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #00e5ff;
}

.nav-links a.router-link-active {
  font-weight: 700;
}

@media (max-width: 850px) {
  .navbar {
    padding: 18px 20px;
  }

  .navbar-container {
    flex-direction: column;
    gap: 18px;
  }

  .nav-links {
    justify-content: center;
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .nav-links {
    gap: 12px;
  }

  .nav-links a {
    font-size: 13px;
  }
}
</style>
