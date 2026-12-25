<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty', 'address-selected'] })
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })

const { summary } = useCart()
const { placeOrder } = useOrders()
const addresses = useAddressStore()
const checkout = useCheckoutStore()
const form = useTemplateRef('form')
const isPaying = ref(false)
const failure = ref('')

const address = computed(() => addresses.items.find((item) => item.id === checkout.addressId))

async function pay({ lastDigits, installments }: { lastDigits: string; installments: number }) {
  if (isPaying.value || !address.value) return
  isPaying.value = true
  failure.value = ''
  // Banka yanıtı bekleniyormuş gibi kısa bir gecikme
  await new Promise((resolve) => setTimeout(resolve, 800))
  try {
    const order = await placeOrder(address.value, lastDigits, installments)
    // Geri tuşuyla ödeme formuna dönülmesin
    await navigateTo(`/siparis-onayi/${order.id}`, { replace: true })
  } catch {
    failure.value = 'Siparişiniz kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.'
    isPaying.value = false
  }
}
</script>

<template>
  <div class="container checkout-grid">
    <section class="checkout-panel">
      <h1>Ödeme</h1>
      <p v-if="address"><b>Teslimat:</b> {{ address.title }}, {{ address.district }} / {{ address.city }} <NuxtLink to="/odeme/teslimat"><u>Değiştir</u></NuxtLink></p>
      <PaymentForm ref="form" :total="summary.total" @pay="pay" />
      <p v-if="failure" class="failure" role="alert">{{ failure }}</p>
    </section>
    <CheckoutSummary :button-text="isPaying ? 'Ödeme alınıyor...' : 'Siparişi Tamamla'" :disabled="isPaying" @proceed="form?.submit()" />
  </div>
</template>

<style scoped>
.failure {
  color: var(--color-error);
}
</style>
