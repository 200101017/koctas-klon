import type { User } from '~/types/user'

export const useAuthStore = defineStore('auth', () => {
  /** Giriş yapılmadıysa null */
  const user = ref<User | null>(null)
  const isLoginOpen = ref(false)

  let markReady = () => {}
  const ready = new Promise<void>((resolve) => {
    markReady = resolve
  })

  /** Sayfa açılırken eski oturum okunur; bu bitmeden kullanıcının giriş yapıp yapmadığı bilinmez */
  const whenReady = () => ready

  return { user, isLoginOpen, whenReady, markReady: () => markReady() }
})
