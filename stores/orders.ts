import type { Order } from '~/types/order'

export const useOrderStore = defineStore('orders', () => {
  /** En yeni sipariş başta */
  const items = ref<Order[]>([])

  const add = (order: Order) => items.value.unshift(order)
  const find = (id: string) => items.value.find((order) => order.id === id)

  return { items, add, find }
})
