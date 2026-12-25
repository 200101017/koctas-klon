<script setup lang="ts">
const ui = useUiStore()
const { cart, summary } = useCart()
</script>

<template>
  <AppModal v-model="ui.isMiniCartOpen" variant="side" :title="`Sepetim (${cart.count})`">
    <EmptyState v-if="!cart.items.length" icon="🛍️" title="Sepetiniz Henüz Boş" />
    <div v-else class="mini">
      <p class="mini__added"><BaseIcon name="check" :size="16" /> Ürün sepetinize eklendi</p>
      <article v-for="item in cart.items" :key="item.key">
        <span class="mini__image"><BaseImage :image="item.image" :alt="item.name" /></span>
        <div>
          <p><b>{{ item.brand }}</b> {{ item.name }}</p>
          <p v-if="Object.keys(item.options).length">{{ Object.values(item.options).join(', ') }}</p>
          <p>{{ item.quantity }} adet · <b>{{ formatPrice(item.price * item.quantity) }}</b></p>
        </div>
        <button type="button" :aria-label="`${item.name} ürününü sepetten sil`" @click="cart.remove(item.key)"><BaseIcon name="trash" :size="18" /></button>
      </article>
      <p class="mini__total"><span>Ara Toplam</span><b>{{ formatPrice(summary.subtotal) }}</b></p>
      <BaseButton @click="navigateTo('/sepet')">Sepete Git</BaseButton>
      <BaseButton variant="outline" @click="ui.isMiniCartOpen = false">Alışverişe Devam Et</BaseButton>
    </div>
  </AppModal>
</template>

<style scoped>
.mini {
  display: grid;
  gap: 12px;
}

.mini__added {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-success-strong);
  font-weight: 500;
}

article {
  display: grid;
  grid-template-columns: 64px 1fr 24px;
  gap: 12px;
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
}

.mini__image {
  height: 64px;
}

.mini__total {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
}
</style>
