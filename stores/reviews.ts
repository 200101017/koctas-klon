import type { UserReview } from '~/types/user'

/** Kullanıcının kendi yazdığı yorumlar */
export const useReviewStore = defineStore('reviews', () => {
  const items = ref<UserReview[]>([])
  const find = (productId: string) => items.value.find((review) => review.productId === productId)

  return { items, find }
})
