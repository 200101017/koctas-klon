import { readFileSync } from 'node:fs'
import type { BannerGroup, BlogArticle, Brand, Campaign, Category, CustomerReview, HomeShowcase, PopularCategory, Product, ProductDetail, ProductReview, Promo } from '../types/catalog'

/** home.json ürünleri kopyalamaz, yalnızca id'lerini tutar */
interface HomeFile {
  topPromos: Promo[]
  showcases: (Omit<HomeShowcase, 'products'> & { productIds: string[] })[]
  reviews: (Omit<ProductReview, 'product'> & { productId: string })[]
  popularCategories: PopularCategory[]
}

function load<T>(name: string): T {
  return JSON.parse(readFileSync(new URL(`./data/${name}.json`, import.meta.url), 'utf8')) as T
}

export const products = load<ProductDetail[]>('products')
export const categories = load<Category[]>('categories')
export const brands = load<Brand[]>('brands')
export const campaigns = load<Campaign[]>('campaigns')
export const banners = load<BannerGroup[]>('banners')
export const reviews = load<(CustomerReview & { productId: string })[]>('reviews')
/** En yeni yazı başta */
export const blog = load<BlogArticle[]>('blog')
export const home = load<HomeFile>('home')

/** Liste yanıtlarında detay alanlarını göndermez */
export function toProduct(detail: ProductDetail): Product {
  const { images, description, specs, variants, soldCount, createdAt, ...product } = detail
  return product
}
