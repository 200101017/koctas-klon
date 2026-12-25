<script setup lang="ts">
import type { CategoryDetail, Product } from '~/types/catalog'

const props = defineProps<{ category: CategoryDetail; products: Product[] }>()
const ui = useUiStore()
const { addById } = useCart()

/** Her alt kategori bir satırdır; ürünü olmayanlar boş satır oluşturmasın */
const rows = computed(() =>
  props.category.children
    .map((child) => ({ ...child, products: props.products.filter((product) => product.subcategorySlug === child.slug) }))
    .filter((row) => row.products.length),
)
const featured = computed(() => props.products.toSorted((a, b) => b.reviewCount - a.reviewCount).slice(0, 15))
</script>

<template>
  <div>
    <h1 class="visually-hidden">{{ category.name }}</h1>
    <section v-for="row in rows" :key="row.slug" class="row">
      <div class="container row__inner">
        <h2><NuxtLink :to="`/kategori/${row.slug}`">{{ row.name }}</NuxtLink></h2>
        <ScrollSlider>
          <NuxtLink v-for="product in row.products" :key="product.id" class="item" :to="`/urun/${product.id}`">
            <span class="item__photo"><BaseImage :image="product.image" alt="" /></span>
            <b>{{ product.name }}</b>
          </NuxtLink>
        </ScrollSlider>
      </div>
    </section>

    <section class="container featured">
      <SectionHeader title="Kategorinin Öne Çıkanları" :to="`/kategori/${category.slug}?sort=recommended`" />
      <div class="grid">
        <ProductCard v-for="product in featured" :key="product.id" :product="product" quick-view buyable @quick-view="ui.quickViewId = $event" @add="addById" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.row {
  padding-block: 40px;
  background: #f8f8f8;
}

.row:nth-of-type(odd) {
  background: #f1f1f1;
}

.row__inner {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  align-items: center;
  gap: 50px;
}

.row h2 {
  display: grid;
  align-items: center;
  align-self: stretch;
  padding-right: 24px;
  border-right: 1px solid #ddd;
  font-size: 24px;
  line-height: 1.25;
}

.item {
  width: 136px;
  font-size: 13px;
  text-align: center;
}

.item__photo {
  display: block;
  width: 126px;
  height: 126px;
  margin: 0 auto 12px;
  overflow: hidden;
  border-radius: 50%;
  background: #fff;
}

.item b {
  font-weight: 500;
}

.featured {
  padding-block: 32px 48px;
}

.grid {
  --card-width: 100%;

  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 1023px) {
  .row {
    padding-block: 20px;
  }

  .row__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .row h2 {
    border: 0;
    font-size: 18px;
  }

  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
</style>
