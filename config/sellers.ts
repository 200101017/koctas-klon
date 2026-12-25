export interface Seller {
  name: string
  score: number
}

// Örnek satıcılar; gerçek mağazalar değildir
const sellers: Seller[] = [
  { name: 'Koçtaş', score: 9.6 },
  { name: 'Kuzey Yapı Market', score: 8.8 },
  { name: 'Ev Dünyam', score: 8.7 },
  { name: 'Usta Çarşısı', score: 9.1 },
  { name: 'Mavi Kapı', score: 8.4 },
]

/** Bir markanın bütün ürünlerini aynı satıcı satar */
export function getSeller(brand: string): Seller {
  const total = [...brand].reduce((sum, letter) => sum + letter.charCodeAt(0), 0)
  return sellers[total % sellers.length]!
}
