/** Üyelere özel sayfalar. Girişten sonra istenen sayfaya geri dönülür */
export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  await auth.whenReady()
  if (!auth.user) return navigateTo({ path: '/giris', query: { devam: to.fullPath } })
})
