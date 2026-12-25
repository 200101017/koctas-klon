<script setup lang="ts">
useSeoMeta({ title: 'İadelerim / İptallerim', robots: 'noindex' })

const { orders, load } = useOrders()
const { status, error, refresh } = useAsyncData('cancelled-orders', load, { lazy: true })
const cancelled = computed(() => orders.items.filter((order) => order.status === 'cancelled'))
</script>

<template>
  <section>
    <h1 class="account-title">İadelerim / İptallerim</h1>
    <EmptyState v-if="error" icon="⚠️" title="Siparişler yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <div v-else-if="cancelled.length" class="account-list">
      <OrderCard v-for="order in cancelled" :key="order.id" :order="order" />
    </div>
    <div v-else-if="status !== 'success'" class="account-list" aria-busy="true">
      <BaseSkeleton v-for="n in 3" :key="n" class="skeleton" />
    </div>
    <EmptyState v-else icon="📦" title="İade veya iptaliniz yok" text="İptal ettiğiniz siparişler burada listelenir." />
  </section>
</template>

<style scoped>
.skeleton {
  height: 160px;
}
</style>
