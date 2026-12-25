import type { User } from '~/types/user'

/** Üyelik bilgilerinin yüzde kaçının dolu olduğu */
export function profileCompletion(user: User): number {
  const fields = [user.firstName, user.lastName, user.email, user.phone, user.birthDate, user.gender, user.favoriteCategory]
  return Math.round((fields.filter(Boolean).length / fields.length) * 100)
}
