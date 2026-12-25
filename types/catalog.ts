import type { InfoSection } from './content'

export interface CategoryChild {
  slug: string
  name: string
}

export interface Category extends CategoryChild {
  icon: string
  children: CategoryChild[]
}

/** Tek bir kategori istendiğinde, alt kategoriyse üst kategorisi de gelir */
export interface CategoryDetail extends CategoryChild {
  parent: CategoryChild | null
  children: CategoryChild[]
}

export interface Brand {
  slug: string
  name: string
  isPopular: boolean
}

/** name: assets/images içindeki fotoğrafın adı. Fotoğraf yoksa ikon gösterilir */
export interface ImageSource {
  name: string
  icon: string
  background: string
}

export interface ProductVariant {
  name: string
  options: string[]
}

export interface ProductSpec {
  label: string
  value: string
}

/** Listelerde ve kartlarda kullanılan kısa ürün bilgisi */
export interface Product {
  id: string
  brand: string
  brandSlug: string
  name: string
  price: number
  /** İndirimden önceki fiyat */
  oldPrice?: number
  rating: number
  reviewCount: number
  freeShipping: boolean
  badge?: string
  image: ImageSource
  categorySlug: string
  subcategorySlug: string
  stock: number
}

/** Ürün detay sayfasının tamamı */
export interface ProductDetail extends Product {
  /** İlki, listelerde de görünen ana görseldir */
  images: ImageSource[]
  description: string
  specs: ProductSpec[]
  variants: ProductVariant[]
  soldCount: number
  createdAt: string
}

export type ProductSort = 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'best-selling'

export interface ProductQuery {
  q?: string
  category?: string
  /** Virgülle ayrılmış marka slug'ları */
  brand?: string
  /** Virgülle ayrılmış renk adları */
  color?: string
  isNew?: string
  minPrice?: number | string
  maxPrice?: number | string
  minRating?: number | string
  freeShipping?: string
  discounted?: string
  inStock?: string
  /** Virgülle ayrılmış ürün id'leri */
  ids?: string
  sort?: ProductSort
  page?: number | string
  pageSize?: number | string
}

export interface Banner {
  id: string
  title: string
  highlight: string
  buttonText: string
  to: string
  artTitle: string
  artSubtitle: string
  image: ImageSource
}

export interface BannerGroup {
  id: string
  label: string
  banners: Banner[]
}

export interface Promo {
  id: string
  title: string
  artTitle: string
  to: string
  image: ImageSource
}

export interface ProductReview {
  id: string
  author: string
  initials: string
  rating: number
  text: string
  product: Product
}

/** Ürün sayfasındaki müşteri yorumu */
export interface CustomerReview {
  id: string
  author: string
  initials: string
  rating: number
  text: string
  date: string
}

export interface Campaign {
  slug: string
  title: string
  artTitle: string
  image: ImageSource
  /** Kampanya ürünlerini getiren filtre, /products ucuna aynen verilir */
  filter: ProductQuery
  isFeatured: boolean
}

export interface BlogPost {
  slug: string
  title: string
  image: ImageSource
}

/** Blog yazısının tamamı; listelerde bölümler gönderilmez */
export interface BlogArticle extends BlogPost {
  category: string
  /** YYYY-AA-GG */
  date: string
  readingMinutes: number
  views: number
  summary: string
  sections: InfoSection[]
}

export type BlogSummary = Omit<BlogArticle, 'sections'>

export interface PopularCategory extends CategoryChild {
  image: ImageSource
}

/** Ana sayfada bir ürün şeridi ve altındaki dört vitrin kartı */
export interface HomeShowcase {
  id: string
  title: string
  to: string
  products: Product[]
  promos: Promo[]
}

export interface HomeData {
  bannerGroups: BannerGroup[]
  /** İndirim oranı en yüksek ürünler */
  deals: Product[]
  topPromos: Promo[]
  showcases: HomeShowcase[]
  reviews: ProductReview[]
  campaigns: Campaign[]
  popularCategories: PopularCategory[]
  blogPosts: BlogPost[]
}

export interface SearchSuggestions {
  products: Pick<Product, 'id' | 'brand' | 'name'>[]
  categories: CategoryChild[]
  brands: Brand[]
}
