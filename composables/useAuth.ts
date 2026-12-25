import type { User as FirebaseUser } from 'firebase/auth'
import type { RegisterData, UserProfile } from '~/types/user'

/** Giriş, üyelik ve oturum. Firebase'e yalnızca services/ klasörü üzerinden erişilir */
export function useAuth() {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const addresses = useAddressStore()
  const orders = useOrderStore()
  const reviews = useReviewStore()
  const checkout = useCheckoutStore()
  const { showToast } = useToast()
  const isConfigured = Boolean(useRuntimeConfig().public.firebase.apiKey)

  /** Firebase bilgileri .env dosyasında yoksa anlaşılır bir hata verir */
  async function loadService() {
    if (!isConfigured) throw new Error('Firebase bilgileri .env dosyasında tanımlı değil.')
    await auth.whenReady()
    return import('~/services/auth')
  }

  async function openAccount(account: FirebaseUser) {
    const data = await import('~/services/userData')
    const [savedProfile, savedCart, savedFavorites] = await Promise.all([
      data.getProfile(account.uid),
      data.getCart(account.uid),
      data.getFavorites(account.uid),
    ])

    let profile = savedProfile
    if (!profile) {
      // İlk giriş (ör. Google ile): profil, hesaptaki addan oluşturulur
      const [firstName = '', ...rest] = (account.displayName ?? '').split(' ')
      profile = { firstName, lastName: rest.join(' '), email: account.email ?? '', phone: '', acceptsMarketing: false }
      await data.saveProfile(account.uid, profile)
    }

    // Önce kullanıcı atanır; sepet ve favoriler bundan sonra hesaba kaydedilir (plugins/session.client.ts)
    const guestCart = cart.items
    auth.user = { ...profile, id: account.uid }
    cart.items = savedCart
    cart.merge(guestCart)
    favorites.productIds = [...new Set([...savedFavorites, ...favorites.productIds])]
    clearGuestData()
  }

  function closeAccount() {
    if (!auth.user) return
    auth.user = null
    cart.clear()
    favorites.productIds = []
    addresses.$patch({ items: [], isLoaded: false })
    orders.items = []
    reviews.items = []
    checkout.addressId = ''
    checkout.reset()
  }

  /** Sayfa ilk açıldığında bir kez çalışır */
  async function restoreSession() {
    try {
      if (!isConfigured) return
      const service = await import('~/services/auth')
      const account = await service.getSignedInAccount()
      if (account) await openAccount(account)
      service.onSignedOut(closeAccount)
    } catch {
      showToast('Hesabınıza ulaşılamadı. Bağlantınızı kontrol edip sayfayı yenileyin.')
    } finally {
      auth.markReady()
    }
  }

  async function login(email: string, password: string, remember: boolean) {
    const service = await loadService()
    await openAccount(await service.signIn(email, password, remember))
  }

  async function loginWithGoogle() {
    const service = await loadService()
    await openAccount(await service.signInWithGoogle())
  }

  async function register({ password, ...profile }: RegisterData) {
    const service = await loadService()
    const account = await service.signUp(profile.email, password, `${profile.firstName} ${profile.lastName}`)
    const data = await import('~/services/userData')
    await data.saveProfile(account.uid, profile)
    await openAccount(account)
  }

  async function logout() {
    try {
      const service = await loadService()
      await service.signOut()
      closeAccount()
      await navigateTo('/')
    } catch {
      showToast('Çıkış yapılamadı, tekrar deneyin')
    }
  }

  async function sendResetEmail(email: string) {
    const service = await loadService()
    await service.sendResetEmail(email)
  }

  async function updateProfile(profile: UserProfile) {
    if (!auth.user) return
    const data = await import('~/services/userData')
    await data.saveProfile(auth.user.id, profile)
    auth.user = { ...profile, id: auth.user.id }
  }

  const hasPassword = async () => (await loadService()).hasPassword()
  const changePassword = async (current: string, next: string) => (await loadService()).changePassword(current, next)

  return { auth, restoreSession, login, loginWithGoogle, register, logout, sendResetEmail, updateProfile, hasPassword, changePassword }
}
