import type { Order, OrderStatus } from '~/types/order'

/** Teslimat simülasyondur: her aşama 5 saniye sürer */
const STAGE_MS = 5000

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
  if (elapsed >= STAGE_MS * 2) return 'delivered'
  return elapsed >= STAGE_MS ? 'shipped' : 'preparing'
}
