import type { Address, Order } from '~/types/order'

export function useOrders() {
  const auth = useAuthStore()
  const orders = useOrderStore()
  const checkout = useCheckoutStore()
  const { cart, summary } = useCart()

  async function load(): Promise<Order[]> {
    const { getOwned } = await import('~/services/userData')
    const items = await getOwned<Order>('orders', auth.user?.id ?? '')
    orders.items = items.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return orders.items
  }

  async function placeOrder(address: Address, cardLastDigits: string, installments: number): Promise<Order> {
    const order: Order = {
      id: `KC${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'preparing',
      items: cart.items,
      address,
      shippingMethod: checkout.shippingMethod,
      summary: summary.value,
      cardLastDigits,
      installments,
    }
    const { saveOwned } = await import('~/services/userData')
    await saveOwned('orders', auth.user?.id ?? '', order)
    // Sepet, sipariş kaydedildikten sonra boşaltılır; hata olursa ürünler kaybolmaz
    orders.add(order)
    cart.clear()
    checkout.reset()
    return order
  }

  async function cancel(order: Order) {
    const { cancelOrder } = await import('~/services/userData')
    await cancelOrder(order.id)
    const saved = orders.find(order.id)
    if (saved) saved.status = 'cancelled'
  }

  return { orders, load, placeOrder, cancel }
}
