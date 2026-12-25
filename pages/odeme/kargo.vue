<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty', 'address-selected'] })
useSeoMeta({ title: 'Kargo Seçimi', robots: 'noindex' })

const { cart } = useCart()
const checkout = useCheckoutStore()

const shipped = computed(() => cart.items.filter((item) => item.delivery === 'cargo'))
const pickedUp = computed(() => cart.items.filter((item) => item.delivery === 'store'))

const method = computed<string>({
  get: () => checkout.shippingMethod,
  set: (value) => {
    checkout.shippingMethod = value === 'express' ? 'express' : 'standard'
  },
})
const feeText = (value: 'standard' | 'express') => {
  const fee = getShippingFee(cart.items, value)
  return fee ? formatPrice(fee) : 'Ücretsiz'
}
</script>

<template>
  <div class="container checkout-grid">
    <section class="checkout-panel">
      <h1>Kargo Seçimi</h1>
      <template v-if="shipped.length">
        <p>Kargoyla gönderilecek {{ shipped.length }} çeşit ürün:</p>
        <DeliveryOption v-model="method" group="shipping" value="standard" icon="truck" title="Standart Kargo" :note="feeText('standard')" text="Tahmini 2-4 iş günü içinde kargoda." />
        <DeliveryOption v-model="method" group="shipping" value="express" icon="truck" title="Hızlı Kargo" :note="feeText('express')" text="Ertesi iş günü kargoda." />
      </template>
      <div v-if="pickedUp.length" class="pickup">
        <b>Mağazadan teslim alınacaklar</b>
        <p v-for="item in pickedUp" :key="item.key">{{ item.quantity }} x {{ item.brand }} {{ item.name }}</p>
      </div>
      <NuxtLink to="/odeme/teslimat">‹ Adres seçimine dön</NuxtLink>
    </section>
    <CheckoutSummary button-text="Ödemeye Geç" @proceed="navigateTo('/odeme/kart')" />
  </div>
</template>

<style scoped>
.pickup {
  display: grid;
  gap: 6px;
  padding: 16px;
  background: var(--color-surface-strong);
}
</style>
