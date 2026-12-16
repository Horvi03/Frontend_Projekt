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
const imageUrl = ref('')
const imageError = ref('')

function handleImageUpload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  imageError.value = ''

  if (!file) return

  if (!file.type.startsWith('image/')) {
    imageError.value = 'Vyber súbor vo formáte obrázka.'
    input.value = ''
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    imageError.value = 'Obrázok môže mať maximálne 5 MB.'
    input.value = ''
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    const image = new Image()

    image.onload = () => {
      const canvas = document.createElement('canvas')
      const maxSize = 1200

      let width = image.width
      let height = image.height

      if (width > height && width > maxSize) {
        height = Math.round((height * maxSize) / width)
        width = maxSize
      } else if (height > maxSize) {
        width = Math.round((width * maxSize) / height)
        height = maxSize
      }

      canvas.width = width
      canvas.height = height

      const context = canvas.getContext('2d')

      if (!context) {
        imageError.value = 'Obrázok sa nepodarilo spracovať.'
        return
      }

      context.drawImage(image, 0, 0, width, height)
      imageUrl.value = canvas.toDataURL('image/jpeg', 0.75)
    }

    image.onerror = () => {
      imageError.value = 'Obrázok sa nepodarilo načítať.'
    }

    image.src = reader.result as string
  }

  reader.onerror = () => {
    imageError.value = 'Obrázok sa nepodarilo načítať.'
  }

  reader.readAsDataURL(file)
}

function removeImage() {
  imageUrl.value = ''
  imageError.value = ''

  const input = document.getElementById('image') as HTMLInputElement

  if (input) {
    input.value = ''
  }
}

function addCar() {
  try {
    carStore.addCar({
      brand: brand.value.trim(),
      model: model.value.trim(),
      year: year.value,
      price: price.value,
      mileage: mileage.value,
      fuel: fuel.value,
      transmission: transmission.value,
      power: power.value,
      location: location.value.trim(),
      description: description.value.trim(),
      imageUrl: imageUrl.value || undefined,
    })

    router.push('/cars')
  } catch {
    imageError.value = 'Inzerát sa nepodarilo uložiť. Skús menší obrázok.'
  }
}
</script>

<template>
  <main>
    <div class="form-heading">
      <h1>Pridať inzerát</h1>
      <p>Vyplň základné informácie o svojom automobile.</p>
    </div>

    <form class="car-form" @submit.prevent="addCar">
      <section class="form-section">
        <h2>Základné informácie</h2>

        <div class="form-grid">
          <div class="form-group">
            <label for="brand">Značka</label>
            <input id="brand" v-model="brand" type="text" placeholder="Napr. Škoda" required />
          </div>

          <div class="form-group">
            <label for="model">Model</label>
            <input id="model" v-model="model" type="text" placeholder="Napr. Octavia" required />
          </div>

          <div class="form-group">
            <label for="year">Rok výroby</label>
            <input
              id="year"
              v-model.number="year"
              type="number"
              min="1900"
              :max="new Date().getFullYear() + 1"
              required
            />
          </div>

          <div class="form-group">
            <label for="price">Cena (€)</label>
            <input
              id="price"
              v-model.number="price"
              type="number"
              min="1"
              placeholder="Napr. 15000"
              required
            />
          </div>
        </div>
      </section>

      <section class="form-section">
        <h2>Technické parametre</h2>

        <div class="form-grid">
          <div class="form-group">
            <label for="mileage">Najazdené kilometre</label>
            <input
              id="mileage"
              v-model.number="mileage"
              type="number"
              min="0"
              placeholder="Napr. 85000"
              required
            />
          </div>

          <div class="form-group">
            <label for="power">Výkon (kW)</label>
            <input
              id="power"
              v-model.number="power"
              type="number"
              min="1"
              placeholder="Napr. 110"
              required
            />
          </div>

          <div class="form-group">
            <label for="fuel">Palivo</label>
            <select id="fuel" v-model="fuel">
              <option>Benzín</option>
              <option>Diesel</option>
              <option>Hybrid</option>
              <option>Elektro</option>
            </select>
          </div>

          <div class="form-group">
            <label for="transmission">Prevodovka</label>
            <select id="transmission" v-model="transmission">
              <option>Manuálna</option>
              <option>Automatická</option>
            </select>
          </div>
        </div>
      </section>

      <section class="form-section">
        <h2>Ďalšie informácie</h2>

        <div class="form-group">
          <label for="location">Lokalita</label>
          <input id="location" v-model="location" type="text" placeholder="Napr. Nitra" required />
        </div>

        <div class="form-group">
          <label for="description">Popis automobilu</label>
          <textarea
            id="description"
            v-model="description"
            rows="5"
            placeholder="Napíš niečo o stave a výbave automobilu..."
          ></textarea>
        </div>
      </section>

      <section class="form-section image-section">
        <h2>Fotografia automobilu</h2>

        <div class="form-group">
          <label for="image">Vyber fotografiu</label>
          <input id="image" type="file" accept="image/*" @change="handleImageUpload" />
          <p class="image-hint">Maximálna veľkosť súboru je 5 MB.</p>
        </div>

        <div v-if="imageUrl" class="image-preview">
          <img :src="imageUrl" alt="Náhľad fotografie automobilu" />

          <button type="button" class="remove-image-button" @click="removeImage">
            Odstrániť fotografiu
          </button>
        </div>

        <p v-if="imageError" class="image-error">
          {{ imageError }}
        </p>
      </section>

      <button class="submit-button" type="submit">Pridať inzerát</button>
    </form>
  </main>
</template>

<style scoped>
.form-heading {
  margin-bottom: 28px;
  text-align: center;
}

.form-heading h1 {
  margin-bottom: 8px;
  text-align: center;
}

.form-heading p {
  color: #6b7280;
  text-align: center;
}

.car-form {
  max-width: 850px;
  margin: 0 auto;
  padding: 30px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(17, 17, 17, 0.05);
}

.form-section {
  margin-bottom: 30px;
}

.form-section h2 {
  font-size: 19px;
  padding-bottom: 12px;
  margin-bottom: 20px;
  border-bottom: 2px solid #00e5ff;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 22px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 7px;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  margin: 0;
}

.form-group textarea {
  resize: vertical;
}

.image-hint {
  color: #6b7280;
  font-size: 13px;
  margin-top: 8px;
}

.image-preview {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.image-preview img {
  width: 100%;
  max-width: 500px;
  max-height: 300px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.remove-image-button {
  background: #111111;
  color: #ffffff;
}

.remove-image-button:hover {
  background: #333333;
}

.image-error {
  color: #dc2626;
  font-size: 14px;
  margin-top: 10px;
}

.submit-button {
  width: 100%;
  padding: 15px;
  font-size: 16px;
}

@media (max-width: 600px) {
  .car-form {
    padding: 20px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
