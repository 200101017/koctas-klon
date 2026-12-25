import type { Request } from 'express'
import type { ProductListResponse } from '../types/api'
import type { ProductDetail, ProductSort } from '../types/catalog'
import { badRequest } from './errors'
import { products, toProduct } from './store'

const MAX_PAGE_SIZE = 60
const NEW_PRODUCT_DAYS = 45

const sorters: Record<ProductSort, (a: ProductDetail, b: ProductDetail) => number> = {
  recommended: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  'best-selling': (a, b) => b.soldCount - a.soldCount,
}

const isSort = (value: string): value is ProductSort => Object.hasOwn(sorters, value)

/** "Işıklı Ayna" ve "isikli ayna" aynı sonucu versin diye Türkçe harfleri sadeleştirir */
export function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function readText(query: Request['query'], key: string): string | undefined {
  const value = query[key]
  if (value === undefined || value === '') return undefined
  if (typeof value !== 'string') throw badRequest(`${key} tek bir değer olmalı`)
  return value
}

function readNumber(query: Request['query'], key: string, min = 0): number | undefined {
  const text = readText(query, key)
  if (text === undefined) return undefined
  const value = Number(text)
  if (!Number.isFinite(value) || value < min) throw badRequest(`${key} en az ${min} olan bir sayı olmalı`)
  return value
}

function readInteger(query: Request['query'], key: string, fallback: number): number {
  const value = readNumber(query, key, 1) ?? fallback
  if (!Number.isInteger(value)) throw badRequest(`${key} tam sayı olmalı`)
  return value
}

export function matchesText(product: ProductDetail, term: string): boolean {
  const text = normalize(`${product.brand} ${product.name} ${product.subcategorySlug.replaceAll('-', ' ')}`)
  return normalize(term).split(/\s+/).every((word) => text.includes(word))
}

const colorsOf = (product: ProductDetail) => product.variants.find((variant) => variant.name === 'Renk')?.options ?? []

/** Örnek veri eskidikçe "Yeni Ürün" boş kalmasın diye bugüne değil, en yeni ürünün tarihine göre hesaplanır */
const newestDate = Math.max(...products.map((product) => Date.parse(product.createdAt)))
const isNew = (product: ProductDetail) => newestDate - Date.parse(product.createdAt) <= NEW_PRODUCT_DAYS * 86_400_000

/** Filtre, sıralama ve sayfalamayı uygular. /products ve /search birlikte kullanır */
export function queryProducts(query: Request['query']): ProductListResponse {
  const term = readText(query, 'q')
  const category = readText(query, 'category')
  const ids = readText(query, 'ids')?.split(',')
  const brandSlugs = readText(query, 'brand')?.split(',')
  const colors = readText(query, 'color')?.split(',')
  const minPrice = readNumber(query, 'minPrice')
  const maxPrice = readNumber(query, 'maxPrice')
  const minRating = readNumber(query, 'minRating')
  const sort = readText(query, 'sort') ?? 'recommended'
  const page = readInteger(query, 'page', 1)
  const pageSize = Math.min(readInteger(query, 'pageSize', 24), MAX_PAGE_SIZE)
  if (!isSort(sort)) throw badRequest(`sort şunlardan biri olmalı: ${Object.keys(sorters).join(', ')}`)

  // Filtre panelindeki seçenekler, marka ve fiyat seçiminden etkilenmemeli
  const base = products.filter(
    (product) =>
      (!ids || ids.includes(product.id)) &&
      (!term || matchesText(product, term)) &&
      (!category || product.categorySlug === category || product.subcategorySlug === category),
  )

  const filtered = base.filter(
    (product) =>
      (!brandSlugs || brandSlugs.includes(product.brandSlug)) &&
      (!colors || colorsOf(product).some((color) => colors.includes(color))) &&
      (minPrice === undefined || product.price >= minPrice) &&
      (maxPrice === undefined || product.price <= maxPrice) &&
      (minRating === undefined || product.rating >= minRating) &&
      (query.freeShipping !== 'true' || product.freeShipping) &&
      (query.discounted !== 'true' || product.oldPrice !== undefined) &&
      (query.isNew !== 'true' || isNew(product)) &&
      (query.inStock !== 'true' || product.stock > 0),
  )

  const sorted = filtered.toSorted(sorters[sort])
  const start = (page - 1) * pageSize

  return {
    data: sorted.slice(start, start + pageSize).map(toProduct),
    pagination: {
      page,
      pageSize,
      totalItems: sorted.length,
      totalPages: Math.ceil(sorted.length / pageSize),
    },
    facets: getFacets(base),
  }
}

function getFacets(items: ProductDetail[]): ProductListResponse['facets'] {
  const counts = new Map<string, { slug: string; name: string; count: number }>()
  for (const { brandSlug, brand } of items) {
    const entry = counts.get(brandSlug) ?? { slug: brandSlug, name: brand, count: 0 }
    entry.count += 1
    counts.set(brandSlug, entry)
  }
  const prices = items.map((item) => item.price)

  return {
    brands: [...counts.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
    colors: [...new Set(items.flatMap(colorsOf))].sort((a, b) => a.localeCompare(b, 'tr')),
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  }
}
