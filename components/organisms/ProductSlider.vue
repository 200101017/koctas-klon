<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ title: string; to: string; products: Product[] }>()
const ui = useUiStore()
const { addById } = useCart()
</script>

<template>
  <section class="container">
    <SectionHeader :title="title" :to="to" />
    <ScrollSlider>
      <ProductCard v-for="product in products" :key="product.id" :product="product" quick-view buyable @quick-view="ui.quickViewId = $event" @add="addById" />
    </ScrollSlider>
  </section>
</template>
