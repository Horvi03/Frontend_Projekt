import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import CarsView from '@/views/CarsView.vue'
import CarDetailView from '@/views/CarDetailView.vue'
import AddCarView from '@/views/AddCarView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import MyListingsView from '@/views/MyListingsView.vue'
import ContactView from '@/views/ContactView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/cars',
      name: 'cars',
      component: CarsView,
    },
    {
      path: '/cars/:id',
      name: 'car-detail',
      component: CarDetailView,
    },
    {
      path: '/add-car',
      name: 'add-car',
      component: AddCarView,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesView,
    },
    {
      path: '/my-listings',
      name: 'my-listings',
      component: MyListingsView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
  ],
})

export default router
