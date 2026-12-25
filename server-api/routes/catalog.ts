import { Router } from 'express'
import type { ApiResponse } from '../../types/api'
import type { BannerGroup, Brand, Campaign, Category, CategoryDetail, HomeData, Product } from '../../types/catalog'
import { notFound } from '../errors'
import { banners, blog, brands, campaigns, categories, home, products, toProduct } from '../store'

export const catalogRoutes = Router()

catalogRoutes.get('/categories', (_req, res) => {
  const body: ApiResponse<Category[]> = { data: categories }
  res.json(body)
})

catalogRoutes.get('/categories/:slug', (req, res) => {
  const body: ApiResponse<CategoryDetail> = { data: findCategory(req.params.slug) }
  res.json(body)
})

function findCategory(slug: string): CategoryDetail {
  for (const { slug: parentSlug, name, children } of categories) {
    if (parentSlug === slug) return { slug, name, parent: null, children }
    const child = children.find((item) => item.slug === slug)
    // Alt kategoride kardeşleri gösterilir ki filtre panelinden geçiş yapılabilsin
    if (child) return { ...child, parent: { slug: parentSlug, name }, children }
  }
  throw notFound('Kategori bulunamadı')
}

catalogRoutes.get('/brands', (_req, res) => {
  const body: ApiResponse<Brand[]> = { data: brands }
  res.json(body)
})

catalogRoutes.get('/brands/:slug', (req, res) => {
  const brand = brands.find((item) => item.slug === req.params.slug)
  if (!brand) throw notFound('Marka bulunamadı')
  const body: ApiResponse<Brand> = { data: brand }
  res.json(body)
})

catalogRoutes.get('/campaigns', (_req, res) => {
  const body: ApiResponse<Campaign[]> = { data: campaigns }
  res.json(body)
})

catalogRoutes.get('/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((item) => item.slug === req.params.slug)
  if (!campaign) throw notFound('Kampanya bulunamadı')
  const body: ApiResponse<Campaign> = { data: campaign }
  res.json(body)
})

catalogRoutes.get('/banners', (_req, res) => {
  const body: ApiResponse<BannerGroup[]> = { data: banners }
  res.json(body)
})

const productsById = new Map(products.map((product) => [product.id, toProduct(product)]))

function getProduct(id: string): Product {
  const product = productsById.get(id)
  if (!product) throw new Error(`home.json içindeki ${id} numaralı ürün products.json'da yok`)
  return product
}

const discountRate = ({ price, oldPrice }: Product) => (oldPrice ? 1 - price / oldPrice : 0)
const deals = products.filter((product) => product.oldPrice && product.stock > 0).map(toProduct)
  .toSorted((a, b) => discountRate(b) - discountRate(a)).slice(0, 12)

// Ana sayfanın tüm bölümleri tek istekte gelir
catalogRoutes.get('/home', (_req, res) => {
  const data: HomeData = {
    bannerGroups: banners,
    deals,
    topPromos: home.topPromos,
    showcases: home.showcases.map(({ productIds, ...showcase }) => ({
      ...showcase,
      products: productIds.map(getProduct),
    })),
    reviews: home.reviews.map(({ productId, ...review }) => ({ ...review, product: getProduct(productId) })),
    campaigns: campaigns.filter((campaign) => campaign.isFeatured),
    popularCategories: home.popularCategories,
    blogPosts: blog.slice(0, 3).map(({ slug, title, image }) => ({ slug, title, image })),
  }
  const body: ApiResponse<HomeData> = { data }
  res.json(body)
})
