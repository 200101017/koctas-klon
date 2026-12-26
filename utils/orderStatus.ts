import type { Order, OrderStatus } from '~/types/order'

/** Teslimat simülasyondur. Sipariş hazırlanırken iptal edilebildiği için ilk aşama daha uzundur */
const PREPARING_MS = 10_000
const SHIPPING_MS = 5000

export const orderStatusLabels: Record<OrderStatus, string> = {
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim Edildi',
  cancelled: 'İptal Edildi',
}

/** Siparişin şu anki durumu. Firestore'a yazılmaz, sipariş saatinden hesaplanır; iptal edilen sipariş ilerlemez */
export function currentOrderStatus(order: Pick<Order, 'status' | 'createdAt'>, now = Date.now()): OrderStatus {
  if (order.status !== 'preparing') return order.status
  const elapsed = now - Date.parse(order.createdAt)
  if (elapsed >= PREPARING_MS + SHIPPING_MS) return 'delivered'
  return elapsed >= PREPARING_MS ? 'shipped' : 'preparing'
}
