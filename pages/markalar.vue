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
  <div class="background">
    <div class="container brands">
      <nav aria-label="Harfler">
        <h2>Filtreler</h2>
        <a v-for="[letter] in groups" :key="letter" :href="`#harf-${letter}`">{{ letter }}</a>
      </nav>
      <div class="box">
        <h1>Tüm Markalar</h1>
        <EmptyState v-if="error" icon="⚠️" title="Markalar yüklenemedi" text="Lütfen biraz sonra tekrar deneyin." />
        <section v-for="[letter, items] in groups" :id="`harf-${letter}`" :key="letter">
          <h2>{{ letter }}</h2>
          <ul>
            <li v-for="brand in items" :key="brand.slug"><NuxtLink :to="`/marka/${brand.slug}`">{{ brand.name }}</NuxtLink></li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-block: 16px 48px;
  background: var(--color-surface);
}

.brands {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  align-items: start;
  gap: 40px;
}

nav {
  position: sticky;
  top: 16px;
  max-height: 420px;
  overflow-y: auto;
  padding: 8px 20px;
}

nav a {
  display: block;
  padding: 10px 8px;
}

nav a:hover {
  color: var(--color-primary);
}

.box {
  padding: 24px 36px 40px;
  background: #fff;
}

h1 {
  margin-bottom: 24px;
  font-size: 20px;
}

h2 {
  font-size: 18px;
}

section {
  padding-top: 24px;
}

section h2 {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
}

ul {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px 16px;
  padding-top: 10px;
}

li a {
  display: block;
  padding-block: 12px;
  font-size: 15px;
}

li a:hover {
  color: var(--color-primary);
}

@media (max-width: 1023px) {
  .brands {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  nav {
    position: static;
    display: flex;
    overflow-x: auto;
    padding: 0;
  }

  nav h2 {
    display: none;
  }

  .box {
    padding: 20px 16px;
  }

  ul {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
