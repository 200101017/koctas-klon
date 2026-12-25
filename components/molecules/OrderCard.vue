<script setup lang="ts">
import type { Order } from '~/types/order'

const MAX_IMAGES = 4
defineProps<{ order: Order }>()
</script>

<template>
  <article class="order">
    <header>
      <p><small>Sipariş Tarihi</small>{{ formatDate(order.createdAt) }}</p>
      <p><small>Sipariş No</small>{{ order.id }}</p>
      <p><small>Toplam</small><b>{{ formatPrice(order.summary.total) }}</b></p>
      <NuxtLink :to="`/hesabim/siparisler/${order.id}`">Sipariş Detayı <BaseIcon name="chevron-right" :size="14" /></NuxtLink>
    </header>
    <div class="order__body">
      <OrderStatusLabel :status="order.status" />
      <span v-for="item in order.items.slice(0, MAX_IMAGES)" :key="item.key" class="order__image"><BaseImage :image="item.image" :alt="item.name" /></span>
      <span v-if="order.items.length > MAX_IMAGES">+{{ order.items.length - MAX_IMAGES }}</span>
    </div>
  </article>
</template>

<style scoped>
.order {
  border: 1px solid var(--color-border);
  border-radius: 6px;
}

header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 32px;
  padding: 14px 16px;
  background: var(--color-surface);
}

small {
  display: block;
  color: var(--color-muted);
}

a {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  color: var(--color-primary);
  font-weight: 500;
}

.order__body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.order__image {
  width: 64px;
  height: 64px;
  border: 1px solid var(--color-border);
}
</style>
