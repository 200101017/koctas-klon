const MAX_ITEMS = 12

/** Son incelenen ürünlerin id'leri, en yenisi başta */
export const useRecentlyViewedStore = defineStore('recentlyViewed', () => {
  const productIds = ref<string[]>([])

  function add(id: string) {
    productIds.value = [id, ...productIds.value.filter((item) => item !== id)].slice(0, MAX_ITEMS)
  }

  return { productIds, add }
})
