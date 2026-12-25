<script setup lang="ts">
const slug = String(useRoute().params.slug)
const route = useRoute()
const { getCategory, getProducts } = useCatalog()

const categoryRequest = useAsyncData(`category-${slug}`, () => getCategory(slug))
const { ready, list, status, error, filters, updateFilters, clearFilters } = useProducts(() => ({ category: slug }))
await Promise.all([categoryRequest, ready])

const category = categoryRequest.data
if (!category.value) throw pageError(categoryRequest.error.value, 'Kategori bulunamadı')

// Ana kategoride önce alt kategoriler tanıtılır; "Tümünü Keşfet" veya bir filtre ürün listesini açar
const isLanding = computed(() => !category.value?.parent && !Object.keys(route.query).length)
const { data: allProducts } = await useAsyncData(`landing-${slug}`, async () =>
  category.value?.parent ? [] : (await getProducts({ category: slug, pageSize: 60 })).data,
)

/** Ana kategoride filtreler temizlenince tanıtıma dönülmez, liste açık kalır */
function clear() {
  return category.value?.parent ? clearFilters() : navigateTo({ path: route.path, query: { sort: 'recommended' } })
}

const breadcrumb = computed(() => {
  const parent = category.value?.parent
  return [...(parent ? [{ label: parent.name, to: `/kategori/${parent.slug}` }] : []), { label: category.value?.name ?? '' }]
})

const title = `${category.value.name} Modelleri ve Fiyatları`
const description = `${category.value.name} kategorisindeki ürünleri inceleyin, fiyat ve markaya göre filtreleyin.`
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div v-if="category && isLanding && allProducts?.length">
    <div class="bar"><div class="container"><AppBreadcrumb :items="breadcrumb" /></div></div>
    <CategoryLanding :category="category" :products="allProducts" />
  </div>
  <div v-else class="container">
    <AppBreadcrumb :items="breadcrumb" />
    <ProductListing
      v-if="category"
      :title="category.name"
      :list="list"
      :is-loading="status === 'pending'"
      :has-error="Boolean(error)"
      :filters="filters"
      :category="category"
      @update="updateFilters"
      @clear="clear"
    />
  </div>
</template>

<style scoped>
.bar {
  background: #3f79b9;
  color: #fff;
  font-weight: 500;
}
</style>
