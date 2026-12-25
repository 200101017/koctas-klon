<script setup lang="ts">
import type { ProductDetail } from '~/types/catalog'

defineProps<{ product: ProductDetail }>()
const emit = defineEmits<{ add: []; showReviews: [] }>()
</script>

<template>
  <div class="bar">
    <div class="container bar__inner">
      <span class="bar__image"><BaseImage :image="product.image" :alt="product.name" /></span>
      <div class="bar__title">
        <b>{{ product.brand }} {{ product.name }}</b>
        <button type="button" @click="emit('showReviews')">{{ product.rating }} <BaseRating :value="product.rating" /> <u>{{ product.reviewCount }} Değerlendirme</u></button>
      </div>
      <strong>{{ formatPrice(product.price) }}</strong>
      <BaseButton :disabled="product.stock === 0" @click="emit('add')"><BaseIcon name="cart" /> {{ product.stock ? 'Sepete Ekle' : 'Tükendi' }}</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.bar {
  position: fixed;
  z-index: 20;
  inset: 0 0 auto;
  background: #fff;
  box-shadow: 0 2px 8px rgb(0 0 0 / 15%);
}

.bar__inner {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-block: 8px;
}

.bar__image {
  flex: none;
  width: 44px;
  height: 44px;
}

.bar__title {
  flex: 1;
  min-width: 0;
}

.bar__title b {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

strong {
  font-size: 22px;
  white-space: nowrap;
}

@media (max-width: 767px) {
  .bar {
    inset: auto 0 0;
  }

  .bar__image,
  .bar__title {
    display: none;
  }

  .bar__inner {
    justify-content: space-between;
  }
}
</style>
