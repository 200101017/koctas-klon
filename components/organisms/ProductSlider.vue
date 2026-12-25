<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ title: string; to: string; products: Product[] }>()
const ui = useUiStore()
</script>

<template>
  <section class="container">
    <SectionHeader :title="title" :to="to" />
    <ScrollSlider>
      <ProductCard v-for="product in products" :key="product.id" :product="product" quick-view @quick-view="ui.quickViewId = $event" />
    </ScrollSlider>
  </section>
</template>
