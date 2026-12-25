import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cardCvv, cardExpiry, cardNumber, emailAddress, newPassword, phoneNumber } from '~/utils/validators'

describe('form kuralları', () => {
  it('e-posta', () => {
    expect(emailAddress('ayse@example.com')).toBeUndefined()
    expect(emailAddress('ayse@example')).toBeTruthy()
  })

  it('telefon boşluklu da yazılabilir', () => {
    expect(phoneNumber('0555 111 22 33')).toBeUndefined()
    expect(phoneNumber('555 111 22 33')).toBeTruthy()
  })

  it('şifre en az 8 karakterdir', () => {
    expect(newPassword('12345678')).toBeUndefined()
    expect(newPassword('1234567')).toBeTruthy()
  })

  it('kart numarasında tek hane yanlışsa yakalar', () => {
    expect(cardNumber('4242 4242 4242 4242')).toBeUndefined()
    expect(cardNumber('4242 4242 4242 4243')).toBeTruthy()
  })

  it('CVV üç hanelidir', () => {
    expect(cardCvv('123')).toBeUndefined()
    expect(cardCvv('12a')).toBeTruthy()
  })
})

describe('kart son kullanma tarihi', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 31, 12))
  })
  afterEach(() => vi.useRealTimers())

  it('yazan ayın son gününe kadar geçerlidir', () => {
    expect(cardExpiry('12/26')).toBeUndefined()
    expect(cardExpiry('11/26')).toBe('Kartın süresi dolmuş')
    expect(cardExpiry('13/27')).toBe('Tarihi AA/YY biçiminde yazın')
  })
})
