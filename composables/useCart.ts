import type { CartAddition } from '~/types/cart'

/** Sepet işlemleri ve sipariş tutarları */
export function useCart() {
  const cart = useCartStore()
  const checkout = useCheckoutStore()
  const ui = useUiStore()

  const summary = computed(() => calculateSummary(cart.items, checkout.shippingMethod, checkout.couponCode))

  function addToCart(addition: CartAddition) {
    cart.add(addition)
    ui.isMiniCartOpen = true
  }

  return { cart, summary, addToCart }
}
