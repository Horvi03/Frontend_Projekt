<script setup lang="ts">
defineProps<{
  searchQuery: string
  maxPrice: number
  minYear: number
}>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:maxPrice': [value: number]
  'update:minYear': [value: number]
}>()

function updateSearch(event: Event) {
  emit('update:searchQuery', (event.target as HTMLInputElement).value)
}

function updateMaxPrice(event: Event) {
  emit('update:maxPrice', Number((event.target as HTMLInputElement).value))
}

function updateMinYear(event: Event) {
  emit('update:minYear', Number((event.target as HTMLInputElement).value))
}
</script>

<template>
  <section class="filters">
    <div class="search-field">
      <label>Vyhľadávanie</label>
      <input
        :value="searchQuery"
        @input="updateSearch"
        type="text"
        placeholder="Značka alebo model auta..."
      />
    </div>

    <div class="filter-field">
      <label>Maximálna cena (€)</label>
      <input :value="maxPrice" @input="updateMaxPrice" type="number" min="0" />
    </div>

    <div class="filter-field">
      <label>Minimálny rok výroby</label>
      <input :value="minYear" @input="updateMinYear" type="number" min="1900" />
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 20px;
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 14px rgba(17, 17, 17, 0.05);
}

.filters label {
  margin-bottom: 6px;
}

.filters input {
  margin-bottom: 0;
}

@media (max-width: 750px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
</style>
