import { describe, expect, it } from 'vitest'
import { getSeller } from '../config/sellers'
import type { User } from '../types/user'
import { estimateShipDate } from '../utils/estimateShipDate'
import { profileCompletion } from '../utils/profileCompletion'

const user: User = { id: '1', firstName: 'Deneme', lastName: 'Kullanıcı', email: 'a@example.com', phone: '', acceptsMarketing: false }

describe('hesap ve sepet yardımcıları', () => {
  it('profil doluluk oranını hesaplar', () => {
    expect(profileCompletion(user)).toBe(43)
    expect(profileCompletion({ ...user, phone: '05551112233', birthDate: '2000-01-01', gender: 'female', favoriteCategory: 'banyo' })).toBe(100)
  })

  it('kargo tarihinde hafta sonunu saymaz', () => {
    // 25 Aralık 2026 cumadır: pazartesi, salı, çarşamba
    expect(estimateShipDate(new Date(2026, 11, 25))).toBe('30 Aralık Çarşamba')
  })

  it('aynı marka için hep aynı satıcıyı verir', () => {
    expect(getSeller('Tornex')).toEqual(getSeller('Tornex'))
  })
})
