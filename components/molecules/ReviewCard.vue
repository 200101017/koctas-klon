<script setup lang="ts">
import type { ProductReview } from '~/types/catalog'

defineProps<{ review: ProductReview }>()
</script>

<template>
  <ProductCard :product="review.product" hide-rating>
    <span class="review">
      <span class="review__head">
        <span class="review__avatar">{{ review.initials }}</span>
        <span>{{ review.author }}<br><BaseRating :value="review.rating" /> {{ review.rating }}</span>
      </span>
      <span class="review__text">{{ review.text }}</span>
    </span>
  </ProductCard>
</template>

<style scoped>
.review {
  display: block;
  padding: 10px 8px 0;
  font-size: 12px;
}

.review__head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.review__avatar {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
}

.review__text {
  display: block;
  min-height: 92px;
  margin-top: 10px;
  padding: 10px;
  border-radius: 6px;
  background: #fbe3d6;
}
</style>
