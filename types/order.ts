import type { CartItem } from './cart'

export interface Address {
  id: string
  /** Kullanıcının verdiği ad: "Ev", "İş" */
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
}

export type ShippingMethod = 'standard' | 'express'

export type OrderStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderSummary {
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export interface Order {
  id: string
  createdAt: string
  status: OrderStatus
  items: CartItem[]
  address: Address
  shippingMethod: ShippingMethod
  summary: OrderSummary
  /** Kart numarasının yalnızca son dört hanesi saklanır */
  cardLastDigits: string
  installments: number
}
