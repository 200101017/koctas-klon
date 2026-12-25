export interface Countdown {
  days: string
  hours: string
  minutes: string
  seconds: string
}

/** Haftalık fırsatlar pazar gece yarısı biter; sayaç bir sonraki pazartesi 00.00'a sayar */
export function endOfWeek(now: Date): Date {
  const daysLeft = 7 - ((now.getDay() + 6) % 7)
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysLeft)
}

export function toCountdown(milliseconds: number): Countdown {
  const total = Math.max(0, Math.floor(milliseconds / 1000))
  const pad = (value: number) => String(value).padStart(2, '0')
  return {
    days: pad(Math.floor(total / 86400)),
    hours: pad(Math.floor(total / 3600) % 24),
    minutes: pad(Math.floor(total / 60) % 60),
    seconds: pad(total % 60),
  }
}
