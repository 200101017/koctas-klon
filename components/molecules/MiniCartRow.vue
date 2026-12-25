<script setup lang="ts">
import type { CartItem } from '~/types/cart'

defineProps<{ item: CartItem }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="mini-row">
    <span class="mini-row__image"><BaseImage :image="item.image" :alt="item.name" /></span>
    <div>
      <NuxtLink :to="`/urun/${item.productId}`"><b>{{ item.brand }} {{ item.name }}</b></NuxtLink>
      <p v-if="Object.keys(item.options).length">{{ Object.values(item.options).join(', ') }}</p>
      <p class="mini-row__price"><span>{{ formatPrice(item.price) }}</span><span>x {{ item.quantity }}</span><b>{{ formatPrice(item.price * item.quantity) }}</b></p>
      <button type="button" :aria-label="`${item.name} ürününü sepetten kaldır`" @click="emit('remove')">Kaldır</button>
    </div>
  </article>
</template>

<style scoped>
.mini-row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  gap: 16px;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-border);
  font-size: 13px;
}

.mini-row__image {
  height: 76px;
}

b {
  color: var(--color-text-strong);
  font-weight: 500;
}

.mini-row__price {
  display: flex;
  justify-content: space-between;
  margin-block: 8px 12px;
}

button {
  color: var(--color-muted);
  font-size: 12px;
  text-decoration: underline;
}
</style>
