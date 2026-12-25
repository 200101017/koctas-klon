<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Teslimat Adresi', robots: 'noindex' })

const { addresses } = useAddresses()
const checkout = useCheckoutStore()
const hasSelection = computed(() => addresses.items.some((item) => item.id === checkout.addressId))
</script>

<template>
  <div class="container checkout-grid">
    <section class="checkout-panel">
      <h1>Teslimat Adresi</h1>
      <AddressBook v-model:selected-id="checkout.addressId" selectable />
    </section>
    <CheckoutSummary button-text="Kargo Seçimine Geç" :disabled="!hasSelection" @proceed="navigateTo('/odeme/kargo')" />
  </div>
</template>
