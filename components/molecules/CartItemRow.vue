<script setup lang="ts">
import type { CartItem, DeliveryMethod } from '~/types/cart'

const props = defineProps<{ item: CartItem; isFavorite: boolean }>()
const emit = defineEmits<{ quantity: [value: number]; delivery: [value: DeliveryMethod]; remove: []; toggleFavorite: [] }>()

const quantity = computed({ get: () => props.item.quantity, set: (value) => emit('quantity', value) })
const delivery = computed<string>({
  get: () => props.item.delivery,
  set: (value) => emit('delivery', value === 'store' ? 'store' : 'cargo'),
})
const shipDate = estimateShipDate()
</script>

<template>
  <article class="row">
    <p v-if="item.freeShipping" class="row__free"><BaseIcon name="check" :size="14" /> Kargo Bedava</p>
    <div class="row__main">
      <NuxtLink class="row__image" :to="`/urun/${item.productId}`"><BaseImage :image="item.image" :alt="item.name" /></NuxtLink>
      <div class="row__title">
        <NuxtLink :to="`/urun/${item.productId}`"><b>{{ item.brand }}</b> {{ item.name }}</NuxtLink>
        <p v-for="(value, name) in item.options" :key="name">{{ name }}: {{ value }}</p>
        <p v-if="item.delivery === 'cargo'"><b>{{ shipDate }}</b> günü tahmini kargoya veriliş tarihidir.</p>
        <p v-if="item.stock <= 5" class="row__stock">Son {{ item.stock }} ürün!</p>
      </div>
      <QuantitySelector v-model="quantity" :max="item.stock" />
      <strong>{{ formatPrice(item.price * item.quantity) }}</strong>
      <div class="row__actions">
        <button type="button" :aria-pressed="isFavorite" :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="emit('toggleFavorite')">{{ isFavorite ? '♥' : '♡' }}</button>
        <button type="button" :aria-label="`${item.name} ürününü sepetten sil`" @click="emit('remove')"><BaseIcon name="trash" :size="18" /></button>
      </div>
    </div>
    <div class="row__delivery">
      <DeliveryOption v-model="delivery" :group="item.key" value="cargo" icon="truck" title="Eve Teslim" note="" text="Tahmini 2-4 iş günü içinde kargoda!" />
      <DeliveryOption v-model="delivery" :group="item.key" value="store" icon="store" title="Mağazadan Ücretsiz Teslim Al" note="" text="Mesai saatlerinde teslim alınabilir." />
    </div>
  </article>
</template>

<style scoped>
.row {
  display: grid;
  gap: 16px;
  padding: 4px 4px 16px;
}

.row__free {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  background: #eaf1fd;
  color: var(--color-info);
}

.row__main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.row__image {
  width: 90px;
  height: 90px;
}

.row__title {
  flex: 1 1 180px;
}

.row__title p {
  margin-top: 8px;
  color: var(--color-muted);
  font-size: 12px;
}

.row__title .row__stock {
  color: var(--color-error);
}

.row strong {
  min-width: 100px;
  font-size: 16px;
  text-align: center;
}

.row__actions {
  display: flex;
  gap: 6px;
}

.row__actions button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  font-size: 18px;
}

.row__delivery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}
</style>
