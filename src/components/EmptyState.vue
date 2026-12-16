<script setup lang="ts">
defineProps<{
  title: string
  message: string
  linkText?: string
  linkTo?: string
}>()
</script>

<template>
  <div class="empty-state">
    <div class="empty-icon">🚗</div>

    <h3>{{ title }}</h3>
    <p>{{ message }}</p>

    <RouterLink v-if="linkText && linkTo" :to="linkTo">
      {{ linkText }}
    </RouterLink>
  </div>
</template>

<style scoped>
.empty-state {
  background-color: #ffffff;
  padding: 45px 25px;
  margin: 25px 0;
  text-align: center;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 14px rgba(17, 17, 17, 0.05);
}

.empty-icon {
  font-size: 42px;
  margin-bottom: 15px;
}

.empty-state h3 {
  color: #111111;
  font-size: 21px;
  margin-bottom: 10px;
}

.empty-state p {
  color: #6b7280;
  margin-bottom: 22px;
}

.empty-state {
  background-color: #ffffff;
  padding: 45px 25px;
  margin: 25px 0;
  text-align: center;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 14px rgba(17, 17, 17, 0.05);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.empty-icon {
  font-size: 42px;
  margin-bottom: 15px;
}

.empty-state h3,
.empty-state p {
  text-align: center;
}

.empty-state a:hover {
  background-color: #00bfd6;
}
</style>
