import type { NuxtError } from '#app'

/** API hatasını hata sayfasına çevirir: kayıt yoksa 404, API'ye ulaşılamıyorsa 503 */
export function pageError(error: NuxtError | null | undefined, notFoundMessage: string) {
  const isNotFound = error?.statusCode === 404
  return createError({
    statusCode: isNotFound ? 404 : 503,
    message: isNotFound ? notFoundMessage : 'Sunucuya ulaşılamadı',
    fatal: true,
  })
}
