import type { ImageSource, Product } from './catalog'

/** Kargo veya mağazadan teslim */
export type DeliveryMethod = 'cargo' | 'store'

export interface CartItem {
  /** Ürün ve seçenekleri birlikte tanımlar: aynı ürünün iki rengi iki satırdır */
  key: string
  productId: string
  brand: string
  name: string
  price: number
  image: ImageSource
  options: Record<string, string>
  quantity: number
  delivery: DeliveryMethod
  stock: number
  freeShipping: boolean
}

export interface CartAddition {
  product: Product
  options: Record<string, string>
  quantity: number
  delivery: DeliveryMethod
}
