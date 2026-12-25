import type { CartItem } from '~/types/cart'

/**
 * Sepet ve favoriler: misafirde tarayıcıda, üyede Firestore'da saklanır.
 * Son incelenenler ve seçili adres her zaman tarayıcıda kalır.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const viewed = useRecentlyViewedStore()
  const checkout = useCheckoutStore()
  const { restoreSession } = useAuth()
  const { showToast } = useToast()

  async function saveToAccount(save: (data: typeof import('~/services/userData')) => Promise<void>) {
    try {
      await save(await import('~/services/userData'))
    } catch {
      showToast('Değişiklik hesabınıza kaydedilemedi')
    }
  }

  function start() {
    cart.items = readList<CartItem>('cart')
    favorites.productIds = readList<string>('favorites')
    viewed.productIds = readList<string>('recently-viewed')
    checkout.addressId = localStorage.getItem('address-id') ?? ''

    cart.$subscribe((_mutation, { items }) => {
      const userId = auth.user?.id
      if (userId) saveToAccount((data) => data.saveCart(userId, items))
      else writeList('cart', items)
    })
    favorites.$subscribe((_mutation, { productIds }) => {
      const userId = auth.user?.id
      if (userId) saveToAccount((data) => data.saveFavorites(userId, productIds))
      else writeList('favorites', productIds)
    })
    viewed.$subscribe((_mutation, state) => writeList('recently-viewed', state.productIds))
    checkout.$subscribe((_mutation, state) => localStorage.setItem('address-id', state.addressId))

    restoreSession()
  }

  // Sunucunun ürettiği HTML ile uyuşsun diye SSR sayfalarında hydration'ın bitmesi beklenir.
  // CSR sayfalarında (sepet, ödeme) beklenmez; middleware'ler sepeti dolu görmelidir.
  if (nuxtApp.payload.serverRendered) onNuxtReady(start)
  else start()
})
