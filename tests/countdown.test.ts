import { describe, expect, it } from 'vitest'
import { endOfWeek, toCountdown } from '../utils/countdown'

describe('haftalık sayaç', () => {
  it('pazartesi 00.00 gününe sayar', () => {
    expect(endOfWeek(new Date(2026, 11, 26, 15))).toEqual(new Date(2026, 11, 28))
    expect(endOfWeek(new Date(2026, 11, 27, 23, 59))).toEqual(new Date(2026, 11, 28))
    expect(endOfWeek(new Date(2026, 11, 28))).toEqual(new Date(2027, 0, 4))
  })

  it('kalan süreyi iki haneli yazar, eksiye düşmez', () => {
    expect(toCountdown(((1 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000)).toEqual({ days: '01', hours: '02', minutes: '03', seconds: '04' })
    expect(toCountdown(-5).seconds).toBe('00')
  })
})
