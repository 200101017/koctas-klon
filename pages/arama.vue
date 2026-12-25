<script setup lang="ts">
const route = useRoute()
const term = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const { ready, list, status, error, filters, updateFilters, clearFilters } = useProducts(() => ({ q: term.value }))
await ready

const title = computed(() => (term.value ? `"${term.value}" için sonuçlar` : 'Tüm Ürünler'))
useSeoMeta({ title, description: 'Ürün arama sonuçları.', ogTitle: title, ogDescription: 'Ürün arama sonuçları.' })
</script>

<template>
  <div class="container">
    <AppBreadcrumb :items="[{ label: 'Arama Sonuçları' }]" />
    <ProductListing
      :title="title"
      :list="list"
      :is-loading="status === 'pending'"
      :has-error="Boolean(error)"
      :filters="filters"
      @update="updateFilters"
      @clear="clearFilters"
    />
  </div>
</template>
