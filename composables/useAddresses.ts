import type { Address } from '~/types/order'

/** Üyenin adresleri. Önce Firestore'a yazılır, başarılı olursa ekrandaki liste güncellenir */
export function useAddresses() {
  const addresses = useAddressStore()
  const userId = computed(() => useAuthStore().user?.id ?? '')

  async function load(): Promise<Address[]> {
    if (!addresses.isLoaded) {
      const { getOwned } = await import('~/services/userData')
      addresses.items = await getOwned<Address>('addresses', userId.value)
      addresses.isLoaded = true
    }
    return addresses.items
  }

  async function save(address: Address) {
    const { saveOwned } = await import('~/services/userData')
    await saveOwned('addresses', userId.value, address)
    addresses.save(address)
  }

  async function remove(id: string) {
    const { removeOwned } = await import('~/services/userData')
    await removeOwned('addresses', id)
    addresses.remove(id)
  }

  return { addresses, load, save, remove }
}
