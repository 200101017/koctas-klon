<script setup lang="ts">
import type { Promo } from '~/types/catalog'

defineProps<{ promos: Promo[] }>()
</script>

<template>
  <section class="container grid" aria-label="Öne çıkan fırsatlar">
    <PromoCard v-for="promo in promos" :key="promo.id" :promo="promo" />
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-block: 44px;
}

@media (max-width: 1023px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-block: 24px;
  }
}
</style>
