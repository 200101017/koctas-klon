<script setup lang="ts">
import type { Order } from '~/types/order'

const props = defineProps<{ order: Order }>()
/** Taksitte ödenen tutar, sipariş toplamından yüksek olabilir */
const paid = computed(() => {
  const { summary, installments } = props.order
  return getInstallments(summary.total).find((plan) => plan.months === installments)?.total ?? summary.total
})
</script>

<template>
  <div class="order">
    <article v-for="item in order.items" :key="item.key">
      <NuxtLink class="image" :to="`/urun/${item.productId}`"><BaseImage :image="item.image" :alt="item.name" /></NuxtLink>
      <p>
        <b>{{ item.brand }}</b> {{ item.name }}<br>
        <template v-if="Object.keys(item.options).length">{{ Object.values(item.options).join(', ') }} · </template>{{ item.quantity }} adet · {{ item.delivery === 'store' ? 'Mağazadan teslim' : 'Kargo' }}
      </p>
      <b>{{ formatPrice(item.price * item.quantity) }}</b>
    </article>
    <div class="details">
      <div>
        <h2>Teslimat Adresi</h2>
        <p>{{ order.address.fullName }}<br>{{ order.address.line }}<br>{{ order.address.district }} / {{ order.address.city }}</p>
        <h2>Ödeme</h2>
        <p>•••• {{ order.cardLastDigits }}, {{ order.installments === 1 ? 'tek çekim' : `${order.installments} taksit` }}: {{ formatPrice(paid) }}</p>
      </div>
      <OrderTotals :summary="order.summary" />
    </div>
  </div>
</template>

<style scoped>
.order {
  display: grid;
  gap: 16px;
}

h2 {
  margin-block: 8px 4px;
  font-size: 15px;
}

article {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: 16px;
  padding-block: 10px;
  border-bottom: 1px solid var(--color-border);
}

.image {
  height: 64px;
}

.details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}
</style>
