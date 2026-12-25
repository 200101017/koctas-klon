<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
useSeoMeta({ title: 'Sepetim', robots: 'noindex' })

const { cart } = useCart()
const auth = useAuthStore()
const favorites = useFavoritesStore()
const { getProducts } = useCatalog()

const { data: lists } = useAsyncData('cart-lists', async () => {
  const [offers, bestSellers] = await Promise.all([
    getProducts({ discounted: 'true', inStock: 'true', pageSize: 12 }),
    getProducts({ sort: 'best-selling', pageSize: 12 }),
  ])
  return { offers: offers.data, bestSellers: bestSellers.data }
}, { lazy: true })

// Fiyat ve stok, sepete eklendiğinden beri değişmiş olabilir
const { error: syncError } = useAsyncData('cart-sync', async () => {
  if (!cart.items.length) return true
  const before = cart.items.length
  const { data } = await getProducts({ ids: cart.items.map((item) => item.productId).join(','), pageSize: 60 })
  cart.sync(data)
  if (cart.items.length < before) useToast().showToast('Tükenen ürünler sepetinizden çıkarıldı')
  return true
}, { lazy: true })

/** Ödeme üyelik ister: misafire önce giriş penceresi açılır */
function proceed() {
  if (auth.user) navigateTo('/odeme/teslimat')
  else auth.isLoginOpen = true
}
</script>

<template>
  <div>
    <template v-if="!cart.items.length">
      <h1 class="visually-hidden">Sepetim</h1>
      <EmptyState icon="🛍️" title="Sepetiniz Henüz Boş">
        <BaseButton variant="success" @click="navigateTo('/')">Alışverişe Başla</BaseButton>
      </EmptyState>
    </template>

    <div v-else class="container checkout-grid">
      <div class="left">
        <CartOffers v-if="lists?.offers.length" :products="lists.offers" />
        <section class="checkout-panel">
          <div class="head">
            <h1>Sepet <small>({{ cart.count }} Ürün)</small></h1>
            <button type="button" @click="cart.clear()"><BaseIcon name="trash" :size="16" /> Sepeti Boşalt</button>
          </div>
          <p v-if="syncError" role="alert">Güncel fiyatlar alınamadı; son bilinen fiyatlar gösteriliyor.</p>
          <CartItemRow
            v-for="item in cart.items"
            :key="item.key"
            :item="item"
            :is-favorite="favorites.has(item.productId)"
            @quantity="cart.setQuantity(item.key, $event)"
            @delivery="cart.setDelivery(item.key, $event)"
            @remove="cart.remove(item.key)"
            @toggle-favorite="favorites.toggle(item.productId)"
          />
        </section>
        <NuxtLink class="continue" to="/"><BaseIcon name="chevron-left" :size="14" /> Alışverişe Devam Et</NuxtLink>
      </div>
      <CheckoutSummary button-text="Ödeme Adımına Devam Et" allow-coupon @proceed="proceed" />
    </div>

    <LoginModal @success="navigateTo('/odeme/teslimat')" />

    <div v-if="lists?.bestSellers.length" class="best">
      <ProductSlider title="Çok Satan Ürünler 🧡" to="/kampanya/cok-satanlar" :products="lists.bestSellers" />
    </div>
  </div>
</template>

<style scoped>
.left {
  display: grid;
  gap: 16px;
  min-width: 0;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.head button {
  display: flex;
  align-items: center;
  gap: 8px;
}

h1 {
  font-size: 22px;
}

h1 small {
  font-size: 15px;
  font-weight: 400;
}

.continue {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 12px;
  padding: 12px 18px;
  border: 1px solid var(--color-muted);
}

.best {
  padding-block: 24px 48px;
  background: #fff;
}
</style>
