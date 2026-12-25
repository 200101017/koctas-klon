import type { Brand, Product } from './catalog'

export interface ApiResponse<T> {
  data: T
}

export interface Pagination {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

/** Filtre panelinde gösterilecek seçenekler */
export interface ProductFacets {
  brands: (Pick<Brand, 'slug' | 'name'> & { count: number })[]
  colors: string[]
  minPrice: number
  maxPrice: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: Pagination
}

export interface ProductListResponse extends PaginatedResponse<Product> {
  facets: ProductFacets
}

export interface ApiError {
  error: { code: string; message: string }
}
