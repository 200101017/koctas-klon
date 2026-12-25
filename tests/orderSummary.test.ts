import { describe, expect, it } from 'vitest'
import { calculateSummary, getShippingFee } from '~/utils/orderSummary'
import { makeItem } from './helpers'

describe('kargo ücreti', () => {
  it('tüm ürünler kargo bedavaysa standart kargo ücretsizdir', () => {
    expect(getShippingFee([makeItem({ freeShipping: true })], 'standard')).toBe(0)
    expect(getShippingFee([makeItem({ freeShipping: true }), makeItem()], 'standard')).toBe(89.9)
  })

  it('mağazadan teslimde ücret yoktur, hızlı kargo her zaman ücretlidir', () => {
    expect(getShippingFee([makeItem({ delivery: 'store' })], 'express')).toBe(0)
    expect(getShippingFee([makeItem({ freeShipping: true })], 'express')).toBe(149.9)
  })
})

describe('sipariş özeti', () => {
  it('indirim ve kargoyla toplamı hesaplar', () => {
    expect(calculateSummary([makeItem({ price: 199.99, quantity: 3 })], 'standard', 'HOSGELDIN10'))
      .toEqual({ subtotal: 599.97, discount: 60, shipping: 89.9, total: 629.87 })
  })

  it('indirim üst sınırı aşmaz', () => {
    expect(calculateSummary([makeItem({ price: 20000 })], 'standard', 'HOSGELDIN10').discount).toBe(500)
  })

  it('geçersiz kod indirim yapmaz', () => {
    expect(calculateSummary([makeItem()], 'standard', 'toString').discount).toBe(0)
  })
})
