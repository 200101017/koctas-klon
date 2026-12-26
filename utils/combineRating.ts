interface Rated {
  rating: number
  reviewCount: number
}

/** Üyelerin verdiği puanları ürünün hazır puanına katar */
export function combineRating<T extends Rated>(product: T, ratings: number[]): T {
  if (!ratings.length) return product
  const reviewCount = product.reviewCount + ratings.length
  const total = product.rating * product.reviewCount + ratings.reduce((sum, rating) => sum + rating, 0)
  return { ...product, reviewCount, rating: Math.round((total / reviewCount) * 10) / 10 }
}
