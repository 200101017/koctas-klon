<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ products: Product[] }>()
const { addById } = useCart()
</script>

<template>
  <section class="offers">
    <h2>Sepetine Özel İndirimli Ürünler</h2>
    <ScrollSlider>
      <article v-for="product in products" :key="product.id">
        <NuxtLink :to="`/urun/${product.id}`"><BaseImage :image="product.image" :alt="product.name" /></NuxtLink>
        <div>
          <p><b>{{ product.brand }}</b> {{ product.name }}</p>
          <p><strong>{{ formatPrice(product.oldPrice ?? product.price) }}</strong><mark v-if="product.oldPrice">Sepetine Özel {{ formatPrice(product.price) }}</mark></p>
          <BaseButton variant="outline" @click="addById(product.id)">Sepete Ekle</BaseButton>
        </div>
      </article>
    </ScrollSlider>
  </section>
</template>

<style scoped>
.offers {
  min-width: 0;
  padding: 20px;
  background: #fff;
}

h2 {
  margin-bottom: 12px;
  font-size: 20px;
}

article {
  display: grid;
  flex: none;
  grid-template-columns: 90px 1fr;
  gap: 10px;
  width: 300px;
  padding: 10px;
  border: 1px solid var(--color-border);
}

article > a {
  height: 110px;
}

article > div {
  display: grid;
  align-content: space-between;
  gap: 6px;
}

mark {
  display: table;
  margin-top: 4px;
  padding: 3px 5px;
  border-radius: 3px;
  background: var(--color-success-button);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
}
</style>
