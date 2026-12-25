<script setup lang="ts">
const props = defineProps<{ productId: string }>()
const emit = defineEmits<{ close: [] }>()

const catalog = useCatalogStore()
const { addToCart } = useCart()

const options = ref<Record<string, string>>({})
const quantity = ref(1)

const { data: product, error, refresh } = useAsyncData(`quick-view-${props.productId}`, async () => {
  const result = await catalog.loadProduct(props.productId)
  options.value = defaultOptions(result.variants)
  return result
}, { server: false, lazy: true })

function add() {
  if (!product.value) return
  const addition = { product: product.value, options: { ...options.value }, quantity: quantity.value, delivery: 'cargo' as const }
  // Önce bu pencere kapanır, yerine mini sepet açılır
  emit('close')
  addToCart(addition)
}
</script>

<template>
  <EmptyState v-if="error" icon="⚠️" title="Ürün yüklenemedi" text="Lütfen biraz sonra tekrar deneyin.">
    <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
  </EmptyState>
  <div v-else-if="!product" class="quick" aria-busy="true">
    <BaseSkeleton class="quick__media" />
    <BaseSkeleton class="quick__media" />
  </div>
  <div v-else class="quick">
    <div class="quick__media"><BaseImage :image="product.image" :alt="`${product.brand} ${product.name}`" /></div>
    <div class="quick__info">
      <h3>{{ product.brand }} {{ product.name }}</h3>
      <p><BaseRating :value="product.rating" /> {{ product.rating }} ({{ product.reviewCount }})</p>
      <ProductPrice :price="product.price" :old-price="product.oldPrice" />
      <p class="quick__text">{{ product.description }}</p>
      <VariantPicker v-if="product.variants.length" v-model="options" :variants="product.variants" />
      <div class="quick__buy">
        <QuantitySelector v-model="quantity" :max="Math.max(product.stock, 1)" />
        <BaseButton :disabled="!product.stock" @click="add">{{ product.stock ? 'Sepete Ekle' : 'Tükendi' }}</BaseButton>
      </div>
      <NuxtLink class="quick__link" :to="`/urun/${product.id}`" @click="emit('close')">Ürün Detayına Git</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.quick {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.quick__media {
  height: 380px;
}

.quick__info {
  display: grid;
  align-content: start;
  gap: 14px;
}

h3 {
  font-size: 18px;
}

.quick__text {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}

.quick__buy {
  display: flex;
  gap: 8px;
}

.quick__buy > button {
  flex: 1;
}

.quick__link {
  color: var(--color-primary);
  text-decoration: underline;
}

@media (max-width: 767px) {
  .quick {
    grid-template-columns: minmax(0, 1fr);
  }

  .quick__media {
    height: 220px;
  }
}
</style>
