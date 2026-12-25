import type { CartItem } from '~/types/cart'
import type { UserReview } from '~/types/user'

/** Üyelerin yazdığı yorumlar */
export function useReviews() {
  const auth = useAuthStore()
  const reviews = useReviewStore()
  const isConfigured = Boolean(useRuntimeConfig().public.firebase.apiKey)

  async function load(): Promise<UserReview[]> {
    const { getOwned } = await import('~/services/userData')
    reviews.items = await getOwned<UserReview>('reviews', auth.user?.id ?? '')
    return reviews.items
  }

  /** Aynı ürüne ikinci kez yazılırsa eski yorumun yerine geçer */
  async function save(item: Pick<CartItem, 'productId' | 'brand' | 'name' | 'image'>, rating: number, text: string) {
    const user = auth.user
    if (!user) return
    const review: UserReview = {
      id: `${user.id}_${item.productId}`,
      productId: item.productId,
      productName: `${item.brand} ${item.name}`,
      productImage: item.image,
      // Soyad herkese açık görünmesin diye kısaltılır
      author: `${user.firstName} ${user.lastName.charAt(0)}.`,
      initials: `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`,
      rating,
      text,
      date: new Date().toISOString(),
    }
    const { saveOwned } = await import('~/services/userData')
    await saveOwned('reviews', user.id, review)
    reviews.items = [review, ...reviews.items.filter((entry) => entry.id !== review.id)]
  }

  async function remove(id: string) {
    const { removeOwned } = await import('~/services/userData')
    await removeOwned('reviews', id)
    reviews.items = reviews.items.filter((review) => review.id !== id)
  }

  async function getForProduct(productId: string): Promise<UserReview[]> {
    if (!isConfigured) return []
    const { getProductReviews } = await import('~/services/userData')
    return getProductReviews(productId)
  }

  return { reviews, load, save, remove, getForProduct }
}
