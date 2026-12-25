import type { Address } from '~/types/order'

export const useAddressStore = defineStore('addresses', () => {
  const items = ref<Address[]>([])
  const isLoaded = ref(false)

  /** Aynı id varsa günceller, yoksa ekler */
  function save(address: Address) {
    const index = items.value.findIndex((item) => item.id === address.id)
    if (index === -1) items.value.push(address)
    else items.value[index] = address
  }

  function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, isLoaded, save, remove }
})
