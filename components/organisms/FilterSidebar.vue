<script setup lang="ts">
import type { ProductFilters } from '~/composables/useProducts'
import type { ProductFacets } from '~/types/api'
import type { CategoryDetail } from '~/types/catalog'

const props = defineProps<{
  filters: ProductFilters
  facets: ProductFacets
  category?: CategoryDetail
  hideBrands?: boolean
}>()
const emit = defineEmits<{ update: [changes: ProductFilters] }>()
const ui = useUiStore()

const selectedBrands = computed(() => props.filters.brand?.split(',') ?? [])

function toggleBrand(slug: string, isChecked: boolean) {
  const others = selectedBrands.value.filter((item) => item !== slug)
  emit('update', { brand: (isChecked ? [...others, slug] : others).join(',') })
}

const flags = [
  { key: 'isNew', label: 'Yeni Ürün' },
  { key: 'freeShipping', label: 'Kargo Bedava' },
  { key: 'discounted', label: 'İndirimli Ürünler' },
  { key: 'inStock', label: 'Stokta Olanlar' },
] as const
const ratings = ['4.5', '4', '3']
</script>

<template>
  <aside class="sidebar" :class="{ 'sidebar--open': ui.isFilterOpen }" aria-label="Filtreler">
    <div class="sidebar__head">
      <b>Filtrele</b>
      <button type="button" aria-label="Filtreleri kapat" @click="ui.isFilterOpen = false"><BaseIcon name="close" /></button>
    </div>

    <FilterGroup v-if="category" title="Kategori">
      <NuxtLink v-if="category.parent" class="parent" :to="`/kategori/${category.parent.slug}`">‹ {{ category.parent.name }}</NuxtLink>
      <NuxtLink v-for="child in category.children" :key="child.slug" class="child" :class="{ active: child.slug === category.slug }" :to="`/kategori/${child.slug}`">{{ child.name }}</NuxtLink>
    </FilterGroup>

    <FilterGroup title="Fiyat">
      <PriceRangeFilter :min="filters.minPrice" :max="filters.maxPrice" :lowest="facets.minPrice" :highest="facets.maxPrice" @apply="emit('update', $event)" />
    </FilterGroup>

    <FilterGroup v-if="!hideBrands && facets.brands.length" title="Marka">
      <BaseCheckbox
        v-for="brand in facets.brands"
        :key="brand.slug"
        :label="brand.name"
        :count="brand.count"
        :model-value="selectedBrands.includes(brand.slug)"
        @update:model-value="toggleBrand(brand.slug, $event)"
      />
    </FilterGroup>

    <FilterGroup title="Puan">
      <button v-for="rating in ratings" :key="rating" type="button" class="rating" :class="{ active: filters.minRating === rating }" :aria-pressed="filters.minRating === rating" @click="emit('update', { minRating: filters.minRating === rating ? '' : rating })">
        <BaseRating :value="Number(rating)" /> {{ rating }} ve üzeri
      </button>
    </FilterGroup>

    <FilterGroup title="Diğer">
      <BaseCheckbox v-for="flag in flags" :key="flag.key" :label="flag.label" :model-value="filters[flag.key] === 'true'" @update:model-value="emit('update', { [flag.key]: $event ? 'true' : '' })" />
    </FilterGroup>

    <BaseButton class="sidebar__apply" @click="ui.isFilterOpen = false">Sonuçları Göster</BaseButton>
  </aside>
</template>

<style scoped>
.sidebar {
  display: grid;
  align-content: start;
  gap: 10px;
}

.sidebar__head,
.sidebar__apply {
  display: none;
}

.parent,
.child {
  display: block;
  padding-block: 6px;
}

.parent {
  font-weight: 500;
}

.child {
  padding-left: 10px;
}

.active {
  color: var(--color-primary);
  font-weight: 700;
}

.rating {
  display: block;
  padding-block: 6px;
}

@media (max-width: 1023px) {
  .sidebar {
    position: fixed;
    z-index: 40;
    inset: 0;
    display: none;
    padding: 16px;
    overflow-y: auto;
    background: #fff;
  }

  .sidebar--open {
    display: grid;
  }

  .sidebar__head {
    display: flex;
    justify-content: space-between;
    font-size: 18px;
  }

  .sidebar__apply {
    position: sticky;
    bottom: 0;
    display: flex;
  }
}
</style>
