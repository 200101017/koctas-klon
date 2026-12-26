<script setup lang="ts">
useSeoMeta({ title: 'Sipariş Detayı', robots: 'noindex' })

const id = String(useRoute().params.id)
const { orders, load, cancel } = useOrders()
const { withStatus } = useOrderStatus()
const { showToast } = useToast()
const { status, error, refresh } = useAsyncData(`order-${id}`, load, { lazy: true })
const order = computed(() => {
  const saved = orders.find(id)
  return saved && withStatus(saved)
})
const isCancelling = ref(false)

async function cancelOrder() {
  if (!order.value || isCancelling.value || !confirm('Sipariş iptal edilsin mi?')) return
  // Onay penceresi açıkken sipariş kargoya verilmiş olabilir
  if (currentOrderStatus(order.value) !== 'preparing') {
    showToast('Sipariş kargoya verildi, iptal edilemez')
    return
  }
  isCancelling.value = true
  try {
    await cancel(order.value)
    showToast('Siparişiniz iptal edildi')
  } catch {
    showToast('Sipariş iptal edilemedi, tekrar deneyin')
  } finally {
    isCancelling.value = false
  }
}
</script>

<template>
  <section>
    <NuxtLink to="/hesabim/siparisler">‹ Siparişlerim</NuxtLink>
    <h1 class="account-title">Sipariş Detayı</h1>
    <div v-if="order" class="account-list">
      <p class="info">
        <OrderStatusLabel :status="order.status" />
        <span>Sipariş No: <b>{{ order.id }}</b></span>
        <span>{{ formatDate(order.createdAt) }}</span>
        <BaseButton v-if="order.status === 'preparing'" variant="outline" :disabled="isCancelling" @click="cancelOrder">Siparişi İptal Et</BaseButton>
      </p>
      <OrderDetails :order="order" />
    </div>
    <EmptyState v-else-if="error" icon="⚠️" title="Sipariş yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <BaseSkeleton v-else-if="status !== 'success'" class="skeleton" />
    <EmptyState v-else icon="📦" title="Sipariş bulunamadı" text="Hesabınızda bu numarayla bir sipariş yok." />
  </section>
</template>

<style scoped>
.info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
}

.skeleton {
  height: 400px;
}
</style>
