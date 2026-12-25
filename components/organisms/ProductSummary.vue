<script setup lang="ts">
import type { DeliveryMethod } from '~/types/cart'
import type { ProductDetail } from '~/types/catalog'

const props = defineProps<{ product: ProductDetail; isFavorite: boolean }>()
const emit = defineEmits<{ add: []; toggleFavorite: []; openTab: [tab: 'info' | 'reviews' | 'installments' | 'returns'] }>()
const options = defineModel<Record<string, string>>('options', { required: true })
const quantity = defineModel<number>('quantity', { required: true })
const delivery = defineModel<DeliveryMethod>('delivery', { required: true })

const isInStock = computed(() => props.product.stock > 0)
const longestPlan = computed(() => getInstallments(props.product.price).at(-1))
const saving = computed(() => (props.product.oldPrice ? props.product.oldPrice - props.product.price : 0))
</script>

<template>
  <section class="summary">
    <div class="summary__title">
      <div>
        <h1>{{ product.brand }} {{ product.name }}</h1>
        <p>Ürün Kodu: {{ product.id }}</p>
      </div>
      <button type="button" @click="emit('openTab', 'reviews')">{{ product.rating }} <BaseRating :value="product.rating" /><u>{{ product.reviewCount }} Değerlendirme</u></button>
    </div>

    <div class="summary__price">
      <strong>{{ formatPrice(product.price) }}</strong>
      <del v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</del>
      <span v-if="saving">{{ formatPrice(saving) }} Kazanç</span>
    </div>
    <p v-if="longestPlan">{{ formatPrice(longestPlan.monthly) }} x {{ longestPlan.months }} Aya Varan <button type="button" @click="emit('openTab', 'installments')"><b>Taksit Seçenekleri</b></button></p>
    <p class="summary__brand">Marka: <NuxtLink :to="`/marka/${product.brandSlug}`">{{ product.brand }}</NuxtLink></p>

    <VariantPicker v-if="product.variants.length" v-model="options" :variants="product.variants" />

    <h2>Teslimat Seçenekleri</h2>
    <DeliveryOption v-model="delivery" value="cargo" icon="truck" title="Standart Teslimat" :note="product.freeShipping ? 'Ücretsiz Kargo' : 'Kargo ücreti sepette hesaplanır'" text="Tahmini 2-4 iş günü içinde kargoda!" />
    <DeliveryOption v-model="delivery" value="store" icon="store" title="Mağazadan Ücretsiz Teslim" note="Kargo ücreti yok" text="Mesai saatlerinde teslim alınabilir." />

    <h2>Adet</h2>
    <div class="buy">
      <QuantitySelector v-model="quantity" :max="Math.max(product.stock, 1)" />
      <BaseButton class="buy__button" :disabled="!isInStock" @click="emit('add')">
        <BaseIcon name="cart" /> {{ isInStock ? 'Sepete Ekle' : 'Tükendi' }}
      </BaseButton>
      <button class="buy__favorite" type="button" :aria-pressed="isFavorite" :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="emit('toggleFavorite')">
        {{ isFavorite ? '♥' : '♡' }}
      </button>
    </div>
    <p v-if="isInStock && product.stock <= 5" class="summary__stock">Son {{ product.stock }} ürün!</p>

    <h2>Ödeme Fırsatları</h2>
    <NuxtLink class="summary__offer" to="/kampanya/kart-indirimi">💳 Anlaşmalı kartlara özel indirim fırsatı</NuxtLink>

    <h2>Ürün Özellikleri</h2>
    <SpecGrid :specs="product.specs" />
    <BaseButton class="summary__specs" variant="outline" @click="emit('openTab', 'info')">Tüm Ürün Özellikleri</BaseButton>

    <h2>Ek Hizmetler ve Bilgiler</h2>
    <button class="summary__returns" type="button" @click="emit('openTab', 'returns')">Bu ürün iade koşullarına tabidir.</button>
    <NuxtLink class="summary__stores" to="/magazalar"><BaseIcon name="pin" :size="16" /> Mağaza Stok Durumu <BaseIcon name="chevron-right" :size="14" /></NuxtLink>
  </section>
</template>

<style scoped>
.summary {
  display: grid;
  align-content: start;
  gap: 14px;
}

.summary__title {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.summary__title button {
  flex: none;
  text-align: right;
}

.summary__title u {
  display: block;
  margin-top: 6px;
}

h1 {
  font-size: 18px;
}

h2 {
  font-size: 14px;
}

.summary__price {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.summary__price strong {
  font-size: 28px;
}

.summary__price del {
  color: var(--color-muted);
  font-size: 16px;
}

.summary__price span {
  padding: 5px 10px;
  border: 1px solid var(--color-primary);
  border-radius: 3px;
  color: var(--color-primary);
}

.summary__brand {
  padding: 10px;
  background: var(--color-surface-strong);
}

.summary__brand a {
  color: var(--color-info);
  font-weight: 500;
}

.buy {
  display: flex;
  gap: 6px;
}

.buy__button {
  flex: 1;
  font-size: 16px;
}

.buy__favorite {
  width: 46px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  color: var(--color-primary);
  font-size: 24px;
}

.summary__offer {
  padding: 12px;
  border: 1px solid var(--color-primary);
  border-radius: 3px;
  background: #f8f2fb;
  color: #5b1a78;
  font-weight: 500;
}

.summary__specs {
  justify-self: start;
}

.summary__returns {
  justify-self: start;
  padding: 10px 14px;
  border-radius: 3px;
  background: #a3262a;
  color: #fff;
  font-weight: 500;
}

.summary__stores {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--color-surface);
}

.summary__stores svg:last-child {
  margin-left: auto;
}

.summary__stock {
  color: #c62828;
  font-weight: 500;
}
</style>
