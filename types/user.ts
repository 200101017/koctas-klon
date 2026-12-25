import type { CustomerReview, ImageSource } from './catalog'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  acceptsMarketing: boolean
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
