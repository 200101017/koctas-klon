import type { CustomerReview, ImageSource } from './catalog'

export type Gender = 'female' | 'male'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  acceptsMarketing: boolean
  /** YYYY-AA-GG */
  birthDate?: string
  gender?: Gender
  favoriteCategory?: string
}

export type UserProfile = Omit<User, 'id'>

export interface RegisterData extends UserProfile {
  password: string
}

/** Üyenin yazdığı yorum. Ürün bilgisi, "Değerlendirmelerim" sayfasında göstermek için saklanır */
export interface UserReview extends CustomerReview {
  productId: string
  productName: string
  productImage: ImageSource
}
