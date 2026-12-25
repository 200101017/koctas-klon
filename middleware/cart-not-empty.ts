/** Sepet boşken ödeme adımlarına girilemez */
export default defineNuxtRouteMiddleware(async () => {
  await useAuthStore().whenReady()
  if (!useCartStore().items.length) return navigateTo('/sepet')
})
