<script setup lang="ts">
const slug = String(useRoute().params.slug)
const { getCategory } = useCatalog()

const categoryRequest = useAsyncData(`category-${slug}`, () => getCategory(slug))
const { ready, list, status, error, filters, updateFilters, clearFilters } = useProducts(() => ({ category: slug }))
await Promise.all([categoryRequest, ready])

const category = categoryRequest.data
if (!category.value) throw pageError(categoryRequest.error.value, 'Kategori bulunamadı')

const breadcrumb = computed(() => {
  const parent = category.value?.parent
  return [...(parent ? [{ label: parent.name, to: `/kategori/${parent.slug}` }] : []), { label: category.value?.name ?? '' }]
})

const title = `${category.value.name} Modelleri ve Fiyatları`
const description = `${category.value.name} kategorisindeki ürünleri inceleyin, fiyat ve markaya göre filtreleyin.`
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div class="container">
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
      @clear="clearFilters"
    />
  </div>
</template>
