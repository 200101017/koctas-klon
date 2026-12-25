<script setup lang="ts">
import type { ProductReview } from '~/types/catalog'

defineProps<{ reviews: ProductReview[] }>()
</script>

<template>
  <section class="container">
    <div class="reviews">
      <h2>Öne Çıkan Müşteri Yorumları 💬</h2>
      <p>Alışverişinde işine yarayacak yorumları senin için seçtik.</p>
      <ScrollSlider>
        <ReviewCard v-for="review in reviews" :key="review.id" :review="review" />
      </ScrollSlider>
    </div>
  </section>
</template>

<style scoped>
.reviews {
  margin-block: 56px;
  padding: 20px;
  border-right: 3px solid #f59a86;
  border-bottom: 3px solid #f59a86;
  border-radius: 8px;
  background: linear-gradient(#f8cfcf, #fbdccb);
}

h2 {
  font-size: 24px;
}

p {
  margin-block: 4px 20px;
}
</style>
