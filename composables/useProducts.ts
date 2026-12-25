import type { ProductQuery } from '~/types/catalog'

const FILTER_KEYS = ['brand', 'color', 'isNew', 'minPrice', 'maxPrice', 'minRating', 'freeShipping', 'inStock', 'discounted', 'sort', 'page'] as const

export type ProductFilters = Partial<Record<(typeof FILTER_KEYS)[number], string>>

/**
 * Filtreli ürün listesi. Seçilen filtreler adres çubuğunda durur; böylece sayfa
 * yenilenince veya bağlantı paylaşılınca aynı sonuç açılır.
 */
export function useProducts(getBaseQuery: () => ProductQuery) {
  const route = useRoute()
  const { getProducts } = useCatalog()

  const filters = computed<ProductFilters>(() => {
    const result: ProductFilters = {}
    for (const key of FILTER_KEYS) {
      const value = route.query[key]
      if (typeof value === 'string' && value) result[key] = value
    }
    return result
  })

  const request = useAsyncData(
    `listing-${route.path}`,
    () => getProducts({ ...getBaseQuery(), ...filters.value } as ProductQuery),
    { watch: [() => route.query] },
  )

  /** Değeri boş olan filtre adresten silinir. Filtre değişince ilk sayfaya dönülür */
  function updateFilters(changes: ProductFilters) {
    const next = { ...route.query, page: undefined, ...changes }
    const query = Object.fromEntries(Object.entries(next).filter(([, value]) => value))
    return navigateTo({ path: route.path, query })
  }

  function clearFilters() {
    const query = route.query.q ? { q: route.query.q } : {}
    return navigateTo({ path: route.path, query })
  }

  return { ready: request, list: request.data, status: request.status, error: request.error, filters, updateFilters, clearFilters }
}
