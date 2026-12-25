/** Teslimat adresi seçilmeden sonraki ödeme adımlarına geçilemez */
export default defineNuxtRouteMiddleware(async () => {
  const { addressId } = useCheckoutStore()
  // Adresler okunamazsa teslimat sayfasına gidilir; hata orada gösterilir
  const addresses = await useAddresses().load().catch(() => [])
  if (!addresses.some((address) => address.id === addressId)) return navigateTo('/odeme/teslimat')
})
