<script setup lang="ts">
import type { ProductFilters } from '~/composables/useProducts'
import type { ProductListResponse } from '~/types/api'
import type { CategoryDetail } from '~/types/catalog'

const props = defineProps<{
  title: string
  list?: ProductListResponse | null
  isLoading: boolean
  hasError: boolean
  filters: ProductFilters
  defaultSort?: string
  category?: CategoryDetail
  hideBrands?: boolean
}>()
const emit = defineEmits<{ update: [changes: ProductFilters]; clear: [] }>()
const ui = useUiStore()
const { addById } = useCart()

const sortOptions = [
  { value: 'recommended', label: 'Seçtiklerimiz' },
  { value: 'best-selling', label: 'Çok Satanlar' },
  { value: 'price-asc', label: 'En Düşük Fiyat' },
  { value: 'price-desc', label: 'En Yüksek Fiyat' },
  { value: 'rating', label: 'En Yüksek Puan' },
  { value: 'newest', label: 'En Yeniler' },
]
const sort = computed({
  get: () => props.filters.sort ?? props.defaultSort ?? 'recommended',
  set: (value) => emit('update', { sort: value }),
})

const selectedColors = computed(() => props.filters.color?.split(',') ?? [])
const withoutColor = (name: string) => selectedColors.value.filter((item) => item !== name).join(',')

function toggleColor(name: string) {
  emit('update', { color: selectedColors.value.includes(name) ? withoutColor(name) : [...selectedColors.value, name].join(',') })
}

/** Seçili filtreler, başlığın altında tek tek kaldırılabilen etiketler olarak görünür */
const tags = computed(() => {
  const { brand, isNew, minPrice, maxPrice, minRating, freeShipping, discounted, inStock } = props.filters
  const brands = brand?.split(',') ?? []
  const result: { label: string; changes: ProductFilters }[] = brands.map((slug) => ({
    label: props.list?.facets.brands.find((item) => item.slug === slug)?.name ?? slug,
    changes: { brand: brands.filter((item) => item !== slug).join(',') },
  }))
  for (const name of selectedColors.value) result.push({ label: name, changes: { color: withoutColor(name) } })
  if (isNew) result.push({ label: 'Yeni Ürün', changes: { isNew: '' } })
  if (minPrice || maxPrice) result.push({ label: `${minPrice ?? 0} – ${maxPrice ?? '∞'} TL`, changes: { minPrice: '', maxPrice: '' } })
  if (minRating) result.push({ label: `${minRating} puan ve üzeri`, changes: { minRating: '' } })
  if (freeShipping) result.push({ label: 'Kargo Bedava', changes: { freeShipping: '' } })
  if (discounted) result.push({ label: 'İndirimli', changes: { discounted: '' } })
  if (inStock) result.push({ label: 'Stokta', changes: { inStock: '' } })
  return result
})

function changePage(page: number) {
  emit('update', { page: String(page) })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="listing">
    <FilterSidebar
      v-if="list"
      :filters="filters"
      :facets="list.facets"
      :category="category"
      :hide-brands="hideBrands"
      @update="emit('update', $event)"
    />
    <BaseSkeleton v-else-if="isLoading" class="listing__side" />
    <div v-else class="listing__side" />

    <section>
      <div class="listing__head">
        <h1>{{ title }}</h1>
        <span v-if="list" class="listing__count">Toplam {{ list.pagination.totalItems }} Ürün</span>
        <BaseButton class="listing__filter" variant="outline" @click="ui.isFilterOpen = true">Filtrele</BaseButton>
        <label class="listing__sort"><span>Sırala</span> <BaseSelect v-model="sort" label="Sıralama" :options="sortOptions" /></label>
      </div>

      <div v-if="list && list.facets.colors.length > 1" class="listing__colors">
        <span>Renk:</span>
        <button v-for="name in list.facets.colors" :key="name" type="button" :aria-pressed="selectedColors.includes(name)" @click="toggleColor(name)">
          <span aria-hidden="true">{{ selectedColors.includes(name) ? '✓' : '+' }}</span> {{ name }}
        </button>
      </div>

      <div v-if="tags.length" class="listing__tags">
        <BaseTag v-for="tag in tags" :key="tag.label" :label="tag.label" @remove="emit('update', tag.changes)" />
        <button type="button" @click="emit('clear')">Temizle</button>
      </div>

      <EmptyState v-if="hasError" icon="⚠️" title="Ürünler yüklenemedi" text="Lütfen biraz sonra tekrar deneyin.">
        <BaseButton @click="emit('clear')">Filtreleri temizle ve tekrar dene</BaseButton>
      </EmptyState>
      <div v-else-if="isLoading" class="grid" aria-busy="true">
        <BaseSkeleton v-for="n in 8" :key="n" class="grid__skeleton" />
      </div>
      <EmptyState v-else-if="!list?.data.length" icon="🔍" title="Ürün bulunamadı" text="Bu seçime uygun bir ürün yok.">
        <BaseButton v-if="tags.length" @click="emit('clear')">Filtreleri Temizle</BaseButton>
      </EmptyState>
      <div v-else class="grid">
        <ProductCard v-for="product in list.data" :key="product.id" :product="product" quick-view buyable @quick-view="ui.quickViewId = $event" @add="addById" />
      </div>

      <AppPagination v-if="list && !hasError" :page="list.pagination.page" :total-pages="list.pagination.totalPages" @change="changePage" />
    </section>
  </div>
</template>

<style scoped>
.listing {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 12px;
  padding-bottom: 40px;
}

.listing__side {
  height: 500px;
}

.listing__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

h1 {
  font-size: 22px;
}

.listing__count {
  padding: 5px 10px;
  background: var(--color-surface-strong);
}

.listing__sort {
  margin-left: auto;
}

.listing__filter {
  display: none;
}

.listing__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.listing__colors {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px 14px;
  overflow-x: auto;
  scrollbar-width: none;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.listing__colors button {
  flex: none;
  padding: 6px 12px;
  border-radius: 3px;
  background: var(--color-surface-strong);
}

.listing__colors button[aria-pressed='true'] {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.listing__tags > button:last-child {
  text-decoration: underline;
}

.grid {
  --card-width: 100%;
  --card-media-height: 218px;

  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.grid__skeleton {
  height: 390px;
}

@media (max-width: 1023px) {
  .listing {
    grid-template-columns: minmax(0, 1fr);
  }

  .listing__side {
    display: none;
  }

  .listing__filter {
    display: inline-flex;
  }

  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .listing__count {
    margin-left: auto;
  }

  .listing__sort span {
    display: none;
  }

  .grid {
    --card-media-height: 160px;

    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
</style>
