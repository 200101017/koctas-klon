import { describe, expect, it } from 'vitest'
import { useCartStore } from '~/stores/cart'
import { makeItem, makeProduct } from './helpers'

const addition = (options: Record<string, string> = {}, quantity = 1) =>
  ({ product: makeProduct(), options, quantity, delivery: 'cargo' as const })

describe('sepet', () => {
  it('aynı ürün ve seçenek tek satırda toplanır', () => {
    const cart = useCartStore()
    cart.add(addition({ Renk: 'Beyaz' }))
    cart.add(addition({ Renk: 'Beyaz' }, 2))
    expect(cart.items).toHaveLength(1)
    expect(cart.count).toBe(3)
  })

  it('farklı renk ayrı satır olur', () => {
    const cart = useCartStore()
    cart.add(addition({ Renk: 'Beyaz' }))
    cart.add(addition({ Renk: 'Siyah' }))
    expect(cart.items).toHaveLength(2)
  })

  it('adet stoğu aşamaz ve birin altına inemez', () => {
    const cart = useCartStore()
    cart.add(addition({}, 99))
    expect(cart.count).toBe(5)
    const key = cart.items[0]!.key
    cart.setQuantity(key, 0)
    expect(cart.count).toBe(1)
    cart.setQuantity(key, 50)
    expect(cart.count).toBe(5)
  })

  it('girişte misafir sepeti hesaptaki sepete katılır', () => {
    const cart = useCartStore()
    cart.items = [makeItem({ quantity: 4 })]
    cart.merge([makeItem({ quantity: 3 }), makeItem({ key: '2', productId: '2' })])
    expect(cart.items.map((item) => item.quantity)).toEqual([5, 1])
  })

  it('güncel fiyatı alır, tükenen ürünü çıkarır', () => {
    const cart = useCartStore()
    cart.items = [makeItem({ quantity: 4 }), makeItem({ key: '2', productId: '2' })]
    cart.sync([makeProduct({ price: 80, stock: 2 }), makeProduct({ id: '2', stock: 0 })])
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0]).toMatchObject({ price: 80, quantity: 2 })
  })
})
