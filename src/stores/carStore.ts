import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Car } from '../types/Car'

export const useCarStore = defineStore('carStore', () => {
  const cars = ref<Car[]>([])

  function addCar(car: Omit<Car, 'id' | 'isFavorite'>) {
    const newCar: Car = {
      ...car,
      id: Date.now(),
      isFavorite: false,
    }

    cars.value.push(newCar)
  }

  function removeCar(id: number) {
    cars.value = cars.value.filter((car) => car.id !== id)
  }

  function toggleFavorite(id: number) {
    const car = cars.value.find((car) => car.id === id)

    if (car) {
      car.isFavorite = !car.isFavorite
    }
  }

  return {
    cars,
    addCar,
    removeCar,
    toggleFavorite,
  }
})
