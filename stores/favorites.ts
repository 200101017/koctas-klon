export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])

  const has = (id: string) => productIds.value.includes(id)

  function toggle(id: string) {
    productIds.value = has(id) ? productIds.value.filter((item) => item !== id) : [...productIds.value, id]
  }

  return { productIds, has, toggle }
})
