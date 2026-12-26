import type { Order } from '~/types/order'

/** Sayfa açıkken saniyede bir güncellenir; sipariş aşamaları yenilemeden ilerler */
export function useOrderStatus() {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    timer = setInterval(() => {
      now.value = Date.now()
    }, 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  const withStatus = (order: Order): Order => ({ ...order, status: currentOrderStatus(order, now.value) })
  return { withStatus }
}
