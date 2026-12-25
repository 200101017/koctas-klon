<script setup lang="ts">
import type { CustomerReview } from '~/types/catalog'

defineProps<{ review: CustomerReview }>()
</script>

<template>
  <article class="review">
    <span class="review__avatar" aria-hidden="true">{{ review.initials }}</span>
    <div>
      <p><b>{{ review.author }}</b> <time :datetime="review.date">{{ formatDate(review.date) }}</time></p>
      <BaseRating :value="review.rating" />
      <p>{{ review.text }}</p>
    </div>
  </article>
</template>

<style scoped>
.review {
  display: flex;
  gap: 14px;
  padding-block: 16px;
  border-top: 1px solid var(--color-border);
}

.review__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
}

time {
  margin-left: 8px;
  color: var(--color-muted);
  font-size: 13px;
}
</style>
