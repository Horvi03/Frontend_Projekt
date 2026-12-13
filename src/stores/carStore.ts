import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Car } from '../types/Car'

export const useCarStore = defineStore('carStore', () => {
  const cars = ref<Car[]>([])

  function addCar(car: Omit<Car, 'id'>) {
    const newCar: Car = {
      ...car,
      id: Date.now(),
    }

    cars.value.push(newCar)
  }

  function removeCar(id: number) {
    cars.value = cars.value.filter((car) => car.id !== id)
  }

  return {
    cars,
    addCar,
    removeCar,
  }
})
