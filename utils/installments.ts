export interface Installment {
  months: number
  monthly: number
  total: number
}

// Örnek vade oranları; gerçek banka oranı değildir
const rates: Record<number, number> = { 3: 1.08, 6: 1.18, 9: 1.3 }

export function getInstallments(price: number): Installment[] {
  return Object.entries(rates).map(([months, rate]) => {
    const total = Math.round(price * rate * 100) / 100
    return { months: Number(months), total, monthly: Math.round((total / Number(months)) * 100) / 100 }
  })
}
