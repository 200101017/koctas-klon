import { describe, expect, it } from 'vitest'
import { normalize, queryProducts } from '../server-api/productQuery'

describe('ürün listesi API sorgusu', () => {
  it('Türkçe harfleri sadeleştirir', () => {
    expect(normalize('IŞIKLI Çöp Şişe')).toBe('isikli cop sise')
  })

  it('fiyata göre sıralar ve filtreler', () => {
    const { data } = queryProducts({ sort: 'price-asc', minPrice: '500', maxPrice: '2000', pageSize: '60' })
    const prices = data.map((product) => product.price)
    expect(prices.length).toBeGreaterThan(0)
    expect(prices).toEqual(prices.toSorted((a, b) => a - b))
    expect(prices.every((price) => price >= 500 && price <= 2000)).toBe(true)
  })

  it('sayfalar birbirini tekrarlamaz', () => {
    const first = queryProducts({ page: '1', pageSize: '10' })
    const second = queryProducts({ page: '2', pageSize: '10' })
    const ids = new Set([...first.data, ...second.data].map((product) => product.id))
    expect(ids.size).toBe(20)
    expect(first.pagination.totalPages).toBe(Math.ceil(first.pagination.totalItems / 10))
  })

  it('renge göre filtreler, renk seçenekleri değişmez', () => {
    const all = queryProducts({ category: 'mobilya' })
    const color = all.facets.colors[0]!
    const filtered = queryProducts({ category: 'mobilya', color })
    expect(filtered.data.length).toBeGreaterThan(0)
    expect(filtered.data.length).toBeLessThan(all.data.length)
    expect(filtered.facets.colors).toEqual(all.facets.colors)
  })

  it('hatalı parametreyi reddeder', () => {
    expect(() => queryProducts({ page: '0' })).toThrow()
    expect(() => queryProducts({ sort: 'rastgele' })).toThrow()
  })
})
