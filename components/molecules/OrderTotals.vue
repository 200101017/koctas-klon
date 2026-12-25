<script setup lang="ts">
import type { OrderSummary } from '~/types/order'

defineProps<{ summary: OrderSummary }>()
</script>

<template>
  <dl class="totals">
    <div><dt>Ara Toplam:</dt><dd>{{ formatPrice(summary.subtotal) }}</dd></div>
    <div><dt>Kargo:</dt><dd :class="{ free: !summary.shipping }">{{ summary.shipping ? formatPrice(summary.shipping) : 'ÜCRETSİZ' }}</dd></div>
    <div v-if="summary.discount" class="discount"><dt>İndirim:</dt><dd>- {{ formatPrice(summary.discount) }}</dd></div>
    <div class="total"><dt>Toplam (KDV Dahil)</dt><dd>{{ formatPrice(summary.total) }}</dd></div>
  </dl>
</template>

<style scoped>
.totals {
  display: grid;
  gap: 10px;
  margin: 0;
}

.totals > div {
  display: flex;
  justify-content: space-between;
}

dd {
  margin: 0;
}

.free {
  color: var(--color-success-strong);
}

.discount {
  color: var(--color-primary);
}

.total {
  font-size: 16px;
  font-weight: 700;
}
</style>
