import type { CartAddition, CartItem, DeliveryMethod } from '~/types/cart'
import type { Product } from '~/types/catalog'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  function add({ product, options, quantity, delivery }: CartAddition) {
    const key = [product.id, ...Object.values(options)].join('|')
    const existing = items.value.find((item) => item.key === key)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock)
      existing.delivery = delivery
      return
    }
    const { id, brand, name, price, image, stock, freeShipping } = product
    items.value.push({ key, productId: id, brand, name, price, image, options, delivery, stock, freeShipping, quantity: Math.min(quantity, stock) })
  }

  function setQuantity(key: string, quantity: number) {
    const item = items.value.find((entry) => entry.key === key)
    if (item) item.quantity = Math.max(1, Math.min(quantity, item.stock))
  }

  function remove(key: string) {
    items.value = items.value.filter((item) => item.key !== key)
  }

  function setDelivery(key: string, delivery: DeliveryMethod) {
    const item = items.value.find((entry) => entry.key === key)
    if (item) item.delivery = delivery
  }

  /** Giriş yapınca, misafirken eklenenler hesaptaki sepete katılır */
  function merge(guestItems: CartItem[]) {
    for (const guestItem of guestItems) {
      const existing = items.value.find((item) => item.key === guestItem.key)
      if (existing) existing.quantity = Math.min(existing.quantity + guestItem.quantity, existing.stock)
      else items.value.push(guestItem)
    }
  }

  function clear() {
    items.value = []
  }

  /** Fiyat ve stok, ürün sepete eklendikten sonra değişmiş olabilir. Tükenen ürünler çıkarılır */
  function sync(products: Product[]) {
    items.value = items.value.flatMap((item) => {
      const product = products.find((entry) => entry.id === item.productId)
      if (!product?.stock) return []
      const { price, stock, freeShipping } = product
      return [{ ...item, price, stock, freeShipping, quantity: Math.min(item.quantity, stock) }]
    })
  }

  return { items, count, add, setQuantity, setDelivery, remove, merge, clear, sync }
})
