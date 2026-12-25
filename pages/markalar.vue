<script setup lang="ts">
import type { Brand } from '~/types/catalog'

const { getBrands } = useCatalog()
const { data: brands, error } = await useAsyncData('brands', getBrands)

/** Markaları baş harfine göre gruplar */
const groups = computed(() => {
  const result = new Map<string, Brand[]>()
  const sorted = (brands.value ?? []).toSorted((a, b) => a.name.localeCompare(b.name, 'tr'))
  for (const brand of sorted) {
    const letter = brand.name.charAt(0).toLocaleUpperCase('tr-TR')
    result.set(letter, [...(result.get(letter) ?? []), brand])
  }
  return [...result]
})

const description = 'Sitedeki tüm markalar, alfabetik sırayla.'
useSeoMeta({ title: 'Tüm Markalar', description, ogTitle: 'Tüm Markalar', ogDescription: description })
</script>

<template>
  <div class="container brands">
    <AppBreadcrumb :items="[{ label: 'Markalar' }]" />
    <h1>Tüm Markalar</h1>
    <EmptyState v-if="error" icon="⚠️" title="Markalar yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
    <section v-for="[letter, items] in groups" :key="letter">
      <h2>{{ letter }}</h2>
      <ul>
        <li v-for="brand in items" :key="brand.slug"><NuxtLink :to="`/marka/${brand.slug}`">{{ brand.name }}</NuxtLink></li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.brands {
  padding-bottom: 40px;
}

h1 {
  margin-bottom: 16px;
  font-size: 26px;
}

section {
  display: grid;
  grid-template-columns: 60px 1fr;
  padding-block: 16px;
  border-top: 1px solid var(--color-border);
}

h2 {
  color: var(--color-primary);
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

a {
  display: block;
  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

a:hover {
  border-color: var(--color-primary);
}
</style>
