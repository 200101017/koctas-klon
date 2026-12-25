<script setup lang="ts">
const ui = useUiStore()
const { cart, summary } = useCart()
</script>

<template>
  <HeaderDropdown :width="360">
    <template #trigger>
      <NuxtLink class="trigger trigger--link" to="/sepet" aria-label="Sepetim">
        <BaseIcon name="cart" :size="26" /><i>{{ cart.count }}</i><b>Sepetim</b>
      </NuxtLink>
      <!-- Dar ekranda fareyle üzerine gelme yerine yandan açılan mini sepet kullanılır -->
      <button class="trigger trigger--button" type="button" aria-label="Mini sepeti aç" @click="ui.isMiniCartOpen = true">
        <BaseIcon name="cart" :size="26" /><i>{{ cart.count }}</i>
      </button>
    </template>

    <p v-if="!cart.items.length" class="empty">Sepetinizde ürün yok.</p>
    <template v-else>
      <div class="items">
        <MiniCartRow v-for="item in cart.items" :key="item.key" :item="item" @remove="cart.remove(item.key)" />
      </div>
      <p class="total"><span>Tutar</span><span>{{ formatPrice(summary.subtotal) }}</span></p>
      <BaseButton class="go" variant="success" @click="navigateTo('/sepet')">Sepete Git</BaseButton>
    </template>
  </HeaderDropdown>
</template>

<style scoped>
.trigger {
  position: relative;
  align-items: center;
  gap: 8px;
}

.trigger--link {
  display: flex;
}

.trigger--button {
  display: none;
}

.trigger b {
  font-size: 12px;
  font-weight: 500;
}

i {
  position: absolute;
  top: -8px;
  left: 14px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font-size: 11px;
  font-style: normal;
  line-height: 18px;
  text-align: center;
}

.empty {
  padding: 24px 16px;
  text-align: center;
}

.items {
  max-height: 340px;
  padding-inline: 16px;
  overflow-y: auto;
}

.total {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  background: #f1f1f1;
  color: var(--color-text-strong);
  font-size: 15px;
  font-weight: 700;
}

.go {
  width: calc(100% - 8px);
  margin: 4px;
}

@media (max-width: 1023px) {
  .trigger--link {
    display: none;
  }

  .trigger--button {
    display: flex;
  }
}
</style>
