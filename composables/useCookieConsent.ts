interface CookieConsent {
  analytics: boolean
  marketing: boolean
}

const NAME = 'cerez-tercihi'

/** Çerez seçimi bir yıl tarayıcıda saklanır; null ise kullanıcı henüz seçim yapmamıştır */
export function useCookieConsent() {
  const consent = useCookie<CookieConsent | null>(NAME, { default: () => null, maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })

  function save(choice: CookieConsent) {
    consent.value = choice
  }

  return { consent, save }
}
