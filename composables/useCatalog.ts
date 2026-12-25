import type { Application, ApplicationReceipt } from '~/types/content'
import type { ApiResponse, ProductListResponse } from '~/types/api'
import type { BlogArticle, BlogSummary, Brand, Campaign, Category, CategoryDetail, CustomerReview, HomeData, Product, ProductDetail, ProductQuery, SearchSuggestions } from '~/types/catalog'

/** Katalog verisine tek giriş noktası: Express API'nin adresini yalnızca bu dosya bilir */
export function useCatalog() {
  const baseURL = useRuntimeConfig().public.apiBase

  async function get<T>(path: string): Promise<T> {
    const response = await $fetch<ApiResponse<T>>(path, { baseURL })
    return response.data
  }

  return {
    getHome: () => get<HomeData>('/home'),
    getCategories: () => get<Category[]>('/categories'),
    getCategory: (slug: string) => get<CategoryDetail>(`/categories/${encodeURIComponent(slug)}`),
    getBrands: () => get<Brand[]>('/brands'),
    getBrand: (slug: string) => get<Brand>(`/brands/${encodeURIComponent(slug)}`),
    getCampaigns: () => get<Campaign[]>('/campaigns'),
    getCampaign: (slug: string) => get<Campaign>(`/campaigns/${encodeURIComponent(slug)}`),
    getProduct: (id: string) => get<ProductDetail>(`/products/${encodeURIComponent(id)}`),
    getSimilarProducts: (id: string) => get<Product[]>(`/products/${encodeURIComponent(id)}/similar`),
    getBoughtTogether: (id: string) => get<Product[]>(`/products/${encodeURIComponent(id)}/bought-together`),
    getReviews: (id: string) => get<CustomerReview[]>(`/products/${encodeURIComponent(id)}/reviews`),
    getBlog: () => get<BlogSummary[]>('/blog'),
    getArticle: (slug: string) => get<BlogArticle>(`/blog/${encodeURIComponent(slug)}`),
    sendApplication: (application: Application) =>
      $fetch<ApiResponse<ApplicationReceipt>>('/applications', { baseURL, method: 'POST', body: application }).then(
        (response) => response.data,
      ),
    getProducts: (query: ProductQuery) => $fetch<ProductListResponse>('/products', { baseURL, query }),
    searchProducts: (query: ProductQuery) => $fetch<ProductListResponse>('/search', { baseURL, query }),
    getSuggestions: (term: string) =>
      $fetch<ApiResponse<SearchSuggestions>>('/search/suggestions', { baseURL, query: { q: term } }).then(
        (response) => response.data,
      ),
  }
}
