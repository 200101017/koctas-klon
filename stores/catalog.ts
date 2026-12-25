import type { Category, ProductDetail } from '~/types/catalog'

/** Birden çok yerde kullanılan katalog verisi. Bir kez alınan veri aynı ziyarette yeniden istenmez */
export const useCatalogStore = defineStore('catalog', () => {
  const { getCategories, getProduct } = useCatalog()

  const categories = ref<Category[]>([])
  const products = ref<Record<string, ProductDetail>>({})

  const findCategory = (slug: string) => categories.value.find((category) => category.slug === slug)

  async function loadCategories() {
    if (!categories.value.length) categories.value = await getCategories()
    return categories.value
  }

  async function loadProduct(id: string): Promise<ProductDetail> {
    const product = products.value[id] ?? (await getProduct(id))
    products.value[id] = product
    return product
  }

  return { categories, products, findCategory, loadCategories, loadProduct }
})
