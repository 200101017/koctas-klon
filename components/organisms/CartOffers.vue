<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ products: Product[] }>()
const cart = useCartStore()
const catalog = useCatalogStore()
const { showToast } = useToast()

/** Liste yanıtında seçenekler yok; ilk seçenekle eklemek için ürünün ayrıntısı alınır */
async function add(id: string) {
  try {
    const product = await catalog.loadProduct(id)
    cart.add({ product, options: defaultOptions(product.variants), quantity: 1, delivery: 'cargo' })
    showToast('Ürün sepetinize eklendi')
  } catch {
    showToast('Ürün eklenemedi, tekrar deneyin')
  }
}
</script>

<template>
  <section class="offers">
    <h2>Sepetine Özel İndirimli Ürünler</h2>
    <ScrollSlider>
      <article v-for="product in products" :key="product.id">
        <NuxtLink :to="`/urun/${product.id}`"><BaseImage :image="product.image" :alt="product.name" /></NuxtLink>
        <div>
          <p><b>{{ product.brand }}</b> {{ product.name }}</p>
          <p><del v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</del> <strong>{{ formatPrice(product.price) }}</strong></p>
          <BaseButton variant="outline" @click="add(product.id)">Sepete Ekle</BaseButton>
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

del {
  color: var(--color-muted);
  font-size: 12px;
}
</style>
