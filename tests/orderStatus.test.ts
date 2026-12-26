import { describe, expect, it } from 'vitest'
import { combineRating } from '../utils/combineRating'
import { currentOrderStatus } from '../utils/orderStatus'
import { makeProduct } from './helpers'

const createdAt = '2026-12-26T10:00:00.000Z'
const after = (seconds: number) => Date.parse(createdAt) + seconds * 1000

describe('sipariş durumu', () => {
  it('10. saniyede kargoya verilir, 15. saniyede teslim edilir', () => {
    const order = { status: 'preparing', createdAt } as const
    expect([0, 9.9, 10, 14.9, 15, 9999].map((seconds) => currentOrderStatus(order, after(seconds)))).toEqual([
      'preparing', 'preparing', 'shipped', 'shipped', 'delivered', 'delivered',
    ])
  })

  it('iptal edilen siparişi ilerletmez', () => {
    expect(currentOrderStatus({ status: 'cancelled', createdAt }, after(60))).toBe('cancelled')
  })
})

describe('ürün puanı', () => {
  it('üye puanlarını ortalamaya katar', () => {
    expect(combineRating(makeProduct({ rating: 4, reviewCount: 2 }), [1])).toMatchObject({ rating: 3, reviewCount: 3 })
    expect(combineRating(makeProduct({ rating: 0, reviewCount: 0 }), [5])).toMatchObject({ rating: 5, reviewCount: 1 })
    expect(combineRating(makeProduct({ rating: 4.3, reviewCount: 19 }), [])).toMatchObject({ rating: 4.3, reviewCount: 19 })
  })
})
