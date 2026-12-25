import type { CartItem } from '~/types/cart'
import type { OrderSummary, ShippingMethod } from '~/types/order'

const STANDARD_FEE = 89.9
const EXPRESS_FEE = 149.9

// Örnek promosyon kodları: indirim oranı ve en yüksek indirim tutarı
export const coupons: Record<string, { title: string; rate: number; max: number }> = {
  HOSGELDIN10: { title: 'Hoş geldin indirimi', rate: 0.1, max: 500 },
  EVIM5: { title: 'Ev yenileme indirimi', rate: 0.05, max: 1000 },
}

export const roundPrice = (value: number) => Math.round(value * 100) / 100

export const isValidCoupon = (code: string) => Object.hasOwn(coupons, code)

/** Mağazadan teslimde ücret yoktur. Standart kargo, tüm ürünler kargo bedavaysa ücretsizdir */
export function getShippingFee(items: CartItem[], method: ShippingMethod): number {
  const shipped = items.filter((item) => item.delivery === 'cargo')
  if (!shipped.length) return 0
  if (method === 'express') return EXPRESS_FEE
  return shipped.every((item) => item.freeShipping) ? 0 : STANDARD_FEE
}

export function calculateSummary(items: CartItem[], method: ShippingMethod, couponCode: string): OrderSummary {
  const subtotal = roundPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const coupon = isValidCoupon(couponCode) ? coupons[couponCode] : undefined
  const discount = coupon ? roundPrice(Math.min(subtotal * coupon.rate, coupon.max)) : 0
  const shipping = getShippingFee(items, method)
  return { subtotal, discount, shipping, total: roundPrice(subtotal - discount + shipping) }
}
