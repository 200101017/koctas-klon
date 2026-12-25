<script setup lang="ts">
import type { LocationQuery } from 'vue-router'

// Girişten sonra dönülecek adres iki sekme arasında korunur
defineProps<{ query: LocationQuery }>()
</script>

<template>
  <nav class="tabs" aria-label="Giriş ve üyelik">
    <NuxtLink :to="{ path: '/giris', query }">Giriş Yap</NuxtLink>
    <NuxtLink :to="{ path: '/kayit', query }">Yeni Üyelik</NuxtLink>
  </nav>
</template>

<style scoped>
.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 40px;
  font-weight: 500;
  text-align: center;
}

a {
  padding-block: 12px;
  border-bottom: 2px solid #ccc;
}

.router-link-active {
  border-color: var(--color-primary);
}
</style>
