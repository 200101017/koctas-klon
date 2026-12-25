/** Kural, değer geçerliyse undefined, değilse hata mesajı döndürür */
export type Rule = (value: string) => string | undefined

export const digitsOnly = (value: string) => value.replace(/\D/g, '')

export const required = (message: string): Rule => (value) => (value.trim() ? undefined : message)

export const minLength = (length: number, message: string): Rule => (value) =>
  value.trim().length >= length ? undefined : message

export const emailAddress: Rule = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : 'Geçerli bir e-posta adresi yazın'

/** Şifredeki boşluklar da sayılır, bu yüzden minLength kullanılmaz */
export const newPassword: Rule = (value) => (value.length >= 8 ? undefined : 'Şifre en az 8 karakter olmalı')

export const phoneNumber: Rule = (value) =>
  /^05\d{9}$/.test(digitsOnly(value)) ? undefined : 'Telefonu 05XX XXX XX XX biçiminde yazın'

/** Luhn algoritması: yanlış yazılmış kart numaralarını yakalar */
export const cardNumber: Rule = (value) => {
  const digits = digitsOnly(value)
  const sum = [...digits].reverse().reduce((total, digit, index) => {
    const number = Number(digit) * (index % 2 ? 2 : 1)
    return total + (number > 9 ? number - 9 : number)
  }, 0)
  return digits.length === 16 && sum % 10 === 0 ? undefined : 'Geçerli bir kart numarası yazın'
}

export const cardExpiry: Rule = (value) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value)
  if (!match) return 'Tarihi AA/YY biçiminde yazın'
  // Kart, yazan ayın son gününe kadar geçerlidir
  const firstInvalidDay = new Date(2000 + Number(match[2]), Number(match[1]), 1)
  return firstInvalidDay > new Date() ? undefined : 'Kartın süresi dolmuş'
}

export const cardCvv: Rule = (value) => (/^\d{3}$/.test(value) ? undefined : 'CVV 3 haneli olmalı')
