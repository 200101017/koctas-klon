import type { Product } from '~/types/catalog'

export interface Toast {
  id: number
  message: string
}

export const useUiStore = defineStore('ui', () => {
  const isMobileMenuOpen = ref(false)
  const isMegaMenuOpen = ref(false)
  const isFilterOpen = ref(false)
  const isMiniCartOpen = ref(false)
  const isLocationOpen = ref(false)
  /** Hızlı bakış penceresinde açık olan ürün */
  const quickViewId = ref<string | null>(null)
  /** "Sepetinize eklendi" penceresinde gösterilen ürün */
  const addedProduct = ref<Product | null>(null)
  /** Üye olunca açılan kutlama penceresi */
  const isWelcomeOpen = ref(false)
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  function closeMenus() {
    isMobileMenuOpen.value = false
    isMegaMenuOpen.value = false
    isMiniCartOpen.value = false
    isLocationOpen.value = false
    quickViewId.value = null
    addedProduct.value = null
  }

  function showToast(message: string) {
    const id = nextToastId++
    toasts.value.push({ id, message })
    setTimeout(() => {
      toasts.value = toasts.value.filter((toast) => toast.id !== id)
    }, 3000)
  }

  return { isMobileMenuOpen, isMegaMenuOpen, isFilterOpen, isMiniCartOpen, isLocationOpen, quickViewId, addedProduct, isWelcomeOpen, toasts, closeMenus, showToast }
})
