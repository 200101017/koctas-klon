/** 24999 -> "24.999 TL", 299.9 -> "299,90 TL" */
export function formatPrice(value: number): string {
  const digits = Number.isInteger(value) ? 0 : 2
  const text = value.toLocaleString('tr-TR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return `${text} TL`
}
