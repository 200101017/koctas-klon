/** Giriş yapmış kullanıcı giriş ve üyelik sayfalarını görmez */
export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  await auth.whenReady()
  if (auth.user) return navigateTo(safeRedirect(to.query.devam))
})
