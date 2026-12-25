import type { CartItem } from '~/types/cart'
import type { Product } from '~/types/catalog'

const image = { name: 'yok', icon: '🪑', background: '#fff' }

export const makeProduct = (changes: Partial<Product> = {}): Product => ({
  id: '1', brand: 'Marka', brandSlug: 'marka', name: 'Sandalye', price: 100, rating: 4, reviewCount: 2,
  freeShipping: false, image, categorySlug: 'mobilya', subcategorySlug: 'sandalye', stock: 5, ...changes,
})

export const makeItem = (changes: Partial<CartItem> = {}): CartItem => ({
  key: '1', productId: '1', brand: 'Marka', name: 'Sandalye', price: 100, image, options: {}, quantity: 1,
  delivery: 'cargo', stock: 5, freeShipping: false, ...changes,
})
