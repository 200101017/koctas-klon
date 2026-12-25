import { Router } from 'express'
import type { ApiResponse, ProductListResponse } from '../../types/api'
import type { CustomerReview, Product, ProductDetail } from '../../types/catalog'
import { notFound } from '../errors'
import { queryProducts } from '../productQuery'
import { products, reviews, toProduct } from '../store'

export const productRoutes = Router()

const LIST_SIZE = 12

function findProduct(id: string): ProductDetail {
  const product = products.find((item) => item.id === id)
  if (!product) throw notFound('Ürün bulunamadı')
  return product
}

productRoutes.get('/', (req, res) => {
  const body: ProductListResponse = queryProducts(req.query)
  res.json(body)
})

// Sabit yollar /:id'den önce gelmeli, yoksa "best-sellers" ürün id'si sanılır
productRoutes.get('/best-sellers', (_req, res) => {
  const data = products.toSorted((a, b) => b.soldCount - a.soldCount).slice(0, LIST_SIZE).map(toProduct)
  const body: ApiResponse<Product[]> = { data }
  res.json(body)
})

productRoutes.get('/new', (_req, res) => {
  const data = products.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, LIST_SIZE).map(toProduct)
  const body: ApiResponse<Product[]> = { data }
  res.json(body)
})

productRoutes.get('/:id', (req, res) => {
  const body: ApiResponse<ProductDetail> = { data: findProduct(req.params.id) }
  res.json(body)
})

productRoutes.get('/:id/similar', (req, res) => {
  const product = findProduct(req.params.id)
  const others = products.filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug)
  // Önce aynı alt kategoridekiler
  const data = others
    .toSorted((a, b) => Number(b.subcategorySlug === product.subcategorySlug) - Number(a.subcategorySlug === product.subcategorySlug))
    .slice(0, LIST_SIZE)
    .map(toProduct)
  const body: ApiResponse<Product[]> = { data }
  res.json(body)
})

productRoutes.get('/:id/bought-together', (req, res) => {
  const product = findProduct(req.params.id)
  // Örnek veride sipariş geçmişi yok; diğer kategorilerin en çok satanı önerilir
  const bestByCategory = new Map<string, ProductDetail>()
  for (const item of products.toSorted((a, b) => b.soldCount - a.soldCount)) {
    if (item.categorySlug !== product.categorySlug && !bestByCategory.has(item.categorySlug)) bestByCategory.set(item.categorySlug, item)
  }
  const body: ApiResponse<Product[]> = { data: [...bestByCategory.values()].slice(0, LIST_SIZE).map(toProduct) }
  res.json(body)
})

productRoutes.get('/:id/reviews', (req, res) => {
  const product = findProduct(req.params.id)
  const data = reviews
    .filter((review) => review.productId === product.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ productId, ...review }) => review)
  const body: ApiResponse<CustomerReview[]> = { data }
  res.json(body)
})
