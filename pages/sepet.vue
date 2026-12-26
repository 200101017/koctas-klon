<script setup lang="ts">
import type { CartItem } from '~/types/cart'
import { getSeller } from '~/config/sellers'

definePageMeta({ layout: 'checkout' })
const description = 'Sepetinizdeki ürünleri görün ve alışverişinizi tamamlayın.'
useSeoMeta({ title: 'Sepetim', description, ogTitle: 'Sepetim', ogDescription: description, robots: 'noindex' })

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

/** Sepet, satıcılara göre bölümlere ayrılır */
const groups = computed(() => {
  const bySeller = new Map<string, { name: string; score: number; items: CartItem[] }>()
  for (const item of cart.items) {
    const seller = getSeller(item.brand)
    const group = bySeller.get(seller.name) ?? { ...seller, items: [] }
    group.items.push(item)
    bySeller.set(seller.name, group)
  }
  return [...bySeller.values()]
})

/** Ödeme üyelik ister: misafire önce giriş penceresi açılır */
function proceed() {
  if (auth.user) navigateTo('/odeme/teslimat')
  else auth.isLoginOpen = true
}
</script>

<template>
  <div>
    <div v-if="!cart.items.length" class="container empty-cart">
      <h1 class="visually-hidden">Sepetim</h1>
      <EmptyState icon="bag" title="Sepetiniz Henüz Boş">
        <BaseButton class="empty-cart__button" variant="success" @click="navigateTo('/')">Alışverişe Başla</BaseButton>
      </EmptyState>
    </div>

    <div v-else class="container checkout-grid">
      <div class="left">
        <CartOffers v-if="lists?.offers.length" :products="lists.offers" />
        <section class="checkout-panel">
          <div class="head">
            <h1>Sepet <small>({{ cart.count }} Ürün)</small></h1>
            <button type="button" @click="cart.clear()"><BaseIcon name="trash" :size="16" /> Sepeti Boşalt</button>
          </div>
          <p v-if="syncError" role="alert">Güncel fiyatlar alınamadı; son bilinen fiyatlar gösteriliyor.</p>
          <section v-for="group in groups" :key="group.name" class="seller">
            <h2>{{ group.name }} <span :aria-label="`Satıcı puanı ${group.score}`">{{ group.score }}</span></h2>
            <CartItemRow
              v-for="item in group.items"
              :key="item.key"
              :item="item"
              :is-favorite="favorites.has(item.productId)"
              @quantity="cart.setQuantity(item.key, $event)"
              @delivery="cart.setDelivery(item.key, $event)"
              @remove="cart.remove(item.key)"
              @toggle-favorite="favorites.toggle(item.productId)"
            />
          </section>
        </section>
        <NuxtLink class="continue" to="/"><BaseIcon name="chevron-left" :size="14" /> Alışverişe Devam Et</NuxtLink>
      </div>
      <CheckoutSummary button-text="Ödeme Adımına Devam Et" allow-coupon @proceed="proceed" />
    </div>

    <LoginModal @success="navigateTo('/odeme/teslimat')" />

    <div v-if="lists?.bestSellers.length" class="best">
      <ProductSlider title="Çok Satan Ürünler 🧡" to="/kampanya/cok-satanlar" :products="lists.bestSellers" />
    </div>
    <div class="services"><ServiceHighlights /></div>
    <NuxtLink class="assistant" to="/kundu" target="_blank" aria-label="Kundu'ya sor"><img :src="findImage('kundu')" alt=""></NuxtLink>
  </div>
</template>

<style scoped>
.empty-cart {
  padding-block: 24px 44px;
}

.empty-cart > :last-child {
  gap: 24px;
  padding-block: 58px 36px;
  background: #fff;
}

.empty-cart__button {
  width: min(260px, 100%);
  margin-top: 4px;
}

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

.seller {
  border: 1px solid #f1f1f1;
}

.seller h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  background: var(--color-surface);
  font-size: 15px;
  font-weight: 500;
}

.seller h2 span {
  padding: 2px 7px;
  background: #3f8f56;
  color: #fff;
  font-size: 13px;
}

.services {
  background: #fff;
}

/* Ev biçimindeki asistan düğmesi */
.assistant {
  position: fixed;
  z-index: 10;
  right: 24px;
  bottom: 80px;
  display: grid;
  place-items: center;
  width: 46px;
  height: 52px;
  padding-top: 14px;
  background: var(--color-primary);
  clip-path: polygon(50% 0, 100% 36%, 100% 100%, 0 100%, 0 36%);
  color: #fff;
}

.assistant img {
  width: 28px;
  height: 28px;
}

/* Telefonda yukarı çık düğmesinin üstünde durur */
@media (max-width: 767px) {
  .assistant {
    bottom: 136px;
  }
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
