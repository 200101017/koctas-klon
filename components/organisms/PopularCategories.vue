<script setup lang="ts">
import type { PopularCategory } from '~/types/catalog'

defineProps<{ categories: PopularCategory[] }>()
</script>

<template>
  <section class="popular">
    <div class="container">
      <SectionHeader title="Popüler Kategoriler 🧐" />
      <ScrollSlider>
        <CategoryBubble v-for="category in categories" :key="category.slug" :category="category" />
      </ScrollSlider>
    </div>
  </section>
</template>

<style scoped>
.popular {
  padding-block: 32px;
  background: var(--color-surface-strong);
}
</style>
