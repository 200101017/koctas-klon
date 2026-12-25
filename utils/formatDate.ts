// Saat dilimi sabit; yoksa sunucu ve tarayıcı farklı gün yazabilir
const formatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** "2026-11-19" → "19 Kasım 2026" */
export const formatDate = (date: string) => formatter.format(new Date(date))
