<script setup lang="ts">
const slug = String(useRoute().params.slug)
const { getBrand } = useCatalog()

const brandRequest = useAsyncData(`brand-${slug}`, () => getBrand(slug))
const { ready, list, status, error, filters, updateFilters, clearFilters } = useProducts(() => ({ brand: slug }))
await Promise.all([brandRequest, ready])

const brand = brandRequest.data
if (!brand.value) throw pageError(brandRequest.error.value, 'Marka bulunamadı')

const title = `${brand.value.name} Ürünleri`
const description = `${brand.value.name} markasının ürünleri ve fiyatları.`
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div v-if="brand" class="container">
    <AppBreadcrumb :items="[{ label: 'Markalar', to: '/markalar' }, { label: brand.name }]" />
    <ProductListing
      :title="brand.name"
      :list="list"
      :is-loading="status === 'pending'"
      :has-error="Boolean(error)"
      :filters="filters"
      hide-brands
      @update="updateFilters"
      @clear="clearFilters"
    />
  </div>
</template>
