import type { ShippingMethod } from '~/types/order'

/** Ödeme adımları arasında taşınan seçimler */
export const useCheckoutStore = defineStore('checkout', () => {
  const addressId = ref('')
  const shippingMethod = ref<ShippingMethod>('standard')
  const couponCode = ref('')

  function reset() {
    shippingMethod.value = 'standard'
    couponCode.value = ''
  }

  return { addressId, shippingMethod, couponCode, reset }
})
