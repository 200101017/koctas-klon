<script setup lang="ts">
import type { DeliveryMethod } from '~/types/cart'

const id = String(useRoute().params.id)
const { getProduct, getSimilarProducts, getBoughtTogether, getReviews, getCategory } = useCatalog()
const { addToCart } = useCart()
const favorites = useFavoritesStore()
const recentlyViewed = useRecentlyViewedStore()
const { showToast } = useToast()

const { data, error } = await useAsyncData(`product-${id}`, async () => {
  const product = await getProduct(id)
  const [category, similar, boughtTogether, reviews] = await Promise.all([
    getCategory(product.subcategorySlug),
    getSimilarProducts(id),
    getBoughtTogether(id),
    getReviews(id),
  ])
  return { product, category, similar, boughtTogether, reviews }
})
if (!data.value) throw pageError(error.value, 'Ürün bulunamadı')
const { product, category, similar, boughtTogether, reviews } = data.value

const title = `${product.brand} ${product.name}`
const breadcrumb = [
  ...(category.parent ? [{ label: category.parent.name, to: `/kategori/${category.parent.slug}` }] : []),
  { label: category.name, to: `/kategori/${category.slug}` },
  { label: title },
]

// Seçimler burada durur; hem ürün özeti hem yapışkan çubuk aynı seçimi sepete ekler
const options = ref(defaultOptions(product.variants))
const quantity = ref(1)
const delivery = ref<DeliveryMethod>('cargo')

function addSelection() {
  addToCart({ product, options: { ...options.value }, quantity: quantity.value, delivery: delivery.value })
}

function toggleFavorite() {
  favorites.toggle(id)
  showToast(favorites.has(id) ? 'Favorilerinize eklendi' : 'Favorilerinizden çıkarıldı')
}

// Üye yorumları Firestore'dan tarayıcıda okunur ve Express'ten gelenlerin üstünde gösterilir
const { getForProduct } = useReviews()
const { data: memberReviews, refresh: refreshReviews } = useAsyncData(`member-reviews-${id}`, () => getForProduct(id), { server: false, lazy: true })
const allReviews = computed(() => [...(memberReviews.value ?? []), ...reviews].sort((a, b) => b.date.localeCompare(a.date)))
const ratedProduct = computed(() => combineRating(product, (memberReviews.value ?? []).map((review) => review.rating)))

const activeTab = ref('info')
function openTab(tab: string) {
  activeTab.value = tab
  document.getElementById('urun-bilgileri')?.scrollIntoView({ behavior: 'smooth' })
}

const overview = ref<HTMLElement | null>(null)
const isOverviewPast = useIsPast(overview)

// Kayıtlı liste sayfa hazır olunca okunur (plugins/session.client.ts), ekleme ondan sonra yapılmalı
onNuxtReady(() => recentlyViewed.add(id))

useSeoMeta({ title, description: product.description, ogTitle: title, ogDescription: product.description })
</script>

<template>
  <div>
    <div class="container">
      <AppBreadcrumb :items="breadcrumb" />
      <div ref="overview" class="product">
        <ProductGallery :images="product.images" :alt="product.name" :badge="product.badge" />
        <ProductSummary
          v-model:options="options"
          v-model:quantity="quantity"
          v-model:delivery="delivery"
          :product="ratedProduct"
          :is-favorite="favorites.has(id)"
          @add="addSelection"
          @toggle-favorite="toggleFavorite"
          @open-tab="openTab"
        />
      </div>
    </div>
    <ProductSlider v-if="similar.length" title="Benzer Ürünler" :to="`/kategori/${product.categorySlug}`" :products="similar" />
    <ProductTabs v-model="activeTab" :product="ratedProduct" :reviews="allReviews" @reviewed="refreshReviews()" />
    <RecentlyViewed :current-id="id" />
    <ProductSlider title="Bu Ürünle Birlikte Satın Alınanlar" to="/kampanya/cok-satanlar" :products="boughtTogether" />

    <ProductStickyBar v-if="isOverviewPast" :product="ratedProduct" @add="addSelection" @show-reviews="openTab('reviews')" />
    <SimilarDock v-if="isOverviewPast && similar.length" :products="similar" />
  </div>
</template>

<style scoped>
.product {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
  margin-bottom: 48px;
}

@media (max-width: 767px) {
  .product {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
