<script setup lang="ts">
useSeoMeta({ title: 'Siparişlerim', robots: 'noindex' })

const { orders, load } = useOrders()
const { withStatus } = useOrderStatus()
const { status, error, refresh } = useAsyncData('orders', load, { lazy: true })
</script>

<template>
  <section>
    <h1 class="account-title">Siparişlerim</h1>
    <EmptyState v-if="error" icon="⚠️" title="Siparişler yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <div v-else-if="orders.items.length" class="account-list">
      <OrderCard v-for="order in orders.items" :key="order.id" :order="withStatus(order)" />
    </div>
    <div v-else-if="status !== 'success'" class="account-list" aria-busy="true">
      <BaseSkeleton v-for="n in 3" :key="n" class="skeleton" />
    </div>
    <EmptyState v-else icon="bag" title="Henüz siparişiniz yok" text="Evinize uygun binlerce ürünü keşfetmeye başlayın.">
      <BaseButton variant="dark" @click="navigateTo('/')">Alışverişe Başla</BaseButton>
    </EmptyState>
  </section>
</template>

<style scoped>
.skeleton {
  height: 160px;
}
</style>
