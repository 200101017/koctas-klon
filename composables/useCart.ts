import type { CartAddition } from '~/types/cart'

/** Sepet işlemleri ve sipariş tutarları */
export function useCart() {
  const cart = useCartStore()
  const checkout = useCheckoutStore()
  const ui = useUiStore()
  const catalog = useCatalogStore()

  const summary = computed(() => calculateSummary(cart.items, checkout.shippingMethod, checkout.couponCode))

  function addToCart(addition: CartAddition) {
    cart.add(addition)
    ui.addedProduct = addition.product
  }

  /** Ürün kartından ekleme: listede seçenekler olmadığı için ürünün ayrıntısı alınır, ilk seçenek kullanılır */
  async function addById(id: string) {
    try {
      const product = await catalog.loadProduct(id)
      addToCart({ product, options: defaultOptions(product.variants), quantity: 1, delivery: 'cargo' })
    } catch {
      ui.showToast('Ürün eklenemedi, tekrar deneyin')
    }
  }

  return { cart, summary, addToCart, addById }
}
