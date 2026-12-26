import { describe, expect, it } from 'vitest'
import { authErrorMessage } from '~/utils/authErrorMessage'
import { defaultOptions } from '~/utils/defaultOptions'
import { formatDate } from '~/utils/formatDate'
import { formatPrice } from '~/utils/formatPrice'
import { getInstallments } from '~/utils/installments'
import { fitMap, toPixel } from '~/utils/mapProjection'
import { safeRedirect } from '~/utils/safeRedirect'

describe('yardımcı işlevler', () => {
  it('fiyat ve tarih Türkçe yazılır', () => {
    expect(formatPrice(24999)).toBe('24.999 TL')
    expect(formatPrice(299.9)).toBe('299,90 TL')
    expect(formatDate('2026-11-19')).toBe('19 Kasım 2026')
  })

  it('girişten sonra başka siteye yönlendirmez', () => {
    expect(safeRedirect('/sepet')).toBe('/sepet')
    for (const path of ['//kotu.example', '/\\kotu.example', 'https://kotu.example', undefined]) {
      expect(safeRedirect(path)).toBe('/hesabim/siparisler')
    }
  })

  it('üç taksit seçeneği hesaplar', () => {
    expect(getInstallments(1000)[0]).toEqual({ months: 3, total: 1080, monthly: 360 })
    expect(getInstallments(1000)).toHaveLength(3)
  })

  it('her seçenek grubunun ilk değerini seçer', () => {
    expect(defaultOptions([{ name: 'Renk', options: ['Beyaz', 'Siyah'] }])).toEqual({ Renk: 'Beyaz' })
  })

  it('Firebase hatasını Türkçe söyler', () => {
    const error = Object.assign(new Error('x'), { code: 'auth/invalid-credential' })
    expect(authErrorMessage(error)).toBe('E-posta veya şifre hatalı.')
  })

  it('harita bütün mağazaların sığdığı yakınlığı seçer', () => {
    expect(toPixel({ latitude: 0, longitude: 0 }, 1)).toEqual({ x: 256, y: 256 })
    const near = { latitude: 40.2, longitude: 29 }
    expect(fitMap([near]).zoom).toBe(13)
    const far = fitMap([near, { latitude: 41, longitude: 39.7 }])
    expect(far.zoom).toBeLessThan(8)
    expect(far.x).toBeGreaterThan(toPixel(near, far.zoom).x)
  })
})
