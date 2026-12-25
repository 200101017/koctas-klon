<script setup lang="ts">
const ui = useUiStore()
const { cart, summary } = useCart()
</script>

<template>
  <AppModal v-model="ui.isMiniCartOpen" variant="side" :title="`Sepetim (${cart.count})`">
    <EmptyState v-if="!cart.items.length" icon="bag" title="Sepetiniz Henüz Boş" />
    <div v-else class="mini">
      <MiniCartRow v-for="item in cart.items" :key="item.key" :item="item" @remove="cart.remove(item.key)" />
      <p class="mini__total"><span>Tutar</span><b>{{ formatPrice(summary.subtotal) }}</b></p>
      <BaseButton variant="success" @click="navigateTo('/sepet')">Sepete Git</BaseButton>
      <BaseButton variant="outline" @click="ui.isMiniCartOpen = false">Alışverişe Devam Et</BaseButton>
    </div>
  </AppModal>
</template>

<style scoped>
.mini {
  display: grid;
  gap: 12px;
}

.mini__total {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
}
</style>
