<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
useSeoMeta({ title: 'Sipariş Onayı', robots: 'noindex' })

const id = String(useRoute().params.id)
const { orders, load } = useOrders()
// Ödemeden gelindiğinde sipariş zaten bellektedir; sayfa yenilenirse Firestore'dan okunur
const { status } = useAsyncData(`order-${id}`, async () => orders.find(id) ?? (await load()), { lazy: true })
const order = computed(() => orders.find(id))
</script>

<template>
  <div v-if="order" class="container confirmation">
    <section class="checkout-panel">
      <div class="done">
        <span><BaseIcon name="check" :size="36" /></span>
        <h1>Siparişiniz Alındı</h1>
        <p>Sipariş numaranız: <b>{{ order.id }}</b> · {{ formatDate(order.createdAt) }}</p>
      </div>
      <OrderDetails :order="order" />
      <BaseButton @click="navigateTo('/')">Alışverişe Devam Et</BaseButton>
      <BaseButton variant="outline" @click="navigateTo('/hesabim/siparisler')">Siparişlerim</BaseButton>
    </section>
  </div>
  <div v-else-if="status === 'pending' || status === 'idle'" class="container confirmation"><BaseSkeleton class="skeleton" /></div>
  <EmptyState v-else icon="📦" title="Sipariş bulunamadı" text="Hesabınızda bu numarayla bir sipariş yok.">
    <BaseButton @click="navigateTo('/hesabim/siparisler')">Siparişlerim</BaseButton>
  </EmptyState>
</template>

<style scoped>
.confirmation {
  max-width: 800px;
  padding-block: 32px 48px;
}

.skeleton {
  height: 400px;
}

.done {
  display: grid;
  justify-items: center;
  gap: 10px;
  text-align: center;
}

.done > span {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-success-strong);
  color: #fff;
}
</style>
