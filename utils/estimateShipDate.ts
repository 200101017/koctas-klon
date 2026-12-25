const formatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' })

/** Sipariş üç iş günü sonra kargoya verilir; hafta sonu sayılmaz */
export function estimateShipDate(from = new Date()): string {
  const date = new Date(from)
  let workingDays = 3
  while (workingDays > 0) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0 && date.getDay() !== 6) workingDays--
  }
  return formatter.format(date)
}
