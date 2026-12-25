const messages: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/email-already-in-use': 'Bu e-posta ile bir üyelik var. Giriş yapmayı deneyin.',
  'auth/weak-password': 'Şifre yeterince güçlü değil.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'İnternet bağlantısı kurulamadı.',
  'auth/user-disabled': 'Bu hesap kapatılmış.',
  'auth/popup-blocked': 'Tarayıcı giriş penceresini engelledi.',
  'auth/operation-not-allowed': 'Bu giriş yöntemi Firebase konsolunda açılmamış.',
}

/** Firebase hatasını kullanıcıya gösterilecek cümleye çevirir */
export function authErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) return 'Bir sorun oluştu, tekrar deneyin.'
  if (!('code' in error)) return error.message
  return messages[String(error.code)] ?? 'Bir sorun oluştu, tekrar deneyin.'
}
