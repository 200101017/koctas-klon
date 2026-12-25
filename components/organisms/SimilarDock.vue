<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ products: Product[] }>()
const isOpen = ref(true)
</script>

<template>
  <aside class="dock" aria-label="Benzer ürünler kısayolu">
    <button type="button" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      <BaseIcon :name="isOpen ? 'chevron-right' : 'chevron-left'" :size="14" /> Benzer Ürünler 🔍
    </button>
    <div v-if="isOpen" class="dock__list">
      <NuxtLink v-for="product in products.slice(0, 3)" :key="product.id" :to="`/urun/${product.id}`">
        <BaseImage :image="product.image" :alt="`${product.brand} ${product.name}`" />
      </NuxtLink>
    </div>
  </aside>
</template>

<style scoped>
.dock {
  position: fixed;
  z-index: 15;
  top: 40%;
  right: 0;
  width: 96px;
  border: 1px solid var(--color-primary);
  background: #fff;
}

button {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 6px;
  background: var(--color-primary);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  text-align: left;
}

.dock__list {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 8px;
}

a {
  width: 56px;
  height: 56px;
  border: 1px solid var(--color-border);
}

@media (max-width: 1023px) {
  .dock {
    display: none;
  }
}
</style>
