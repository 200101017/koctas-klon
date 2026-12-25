export interface Craftsman {
  name: string
  job: string
  city: string
  rating: number
  jobCount: number
}

// Örnek ekipler; gerçek kişi veya işletme değildir
export const craftsmen: Craftsman[] = [
  { name: 'Köşe Boya Ekibi', job: 'Boya ve Badana', city: 'İstanbul', rating: 4.8, jobCount: 126 },
  { name: 'Temiz Kat Boya', job: 'Boya ve Badana', city: 'Ankara', rating: 4.6, jobCount: 84 },
  { name: 'Damla Tesisat', job: 'Su Tesisatı', city: 'İstanbul', rating: 4.7, jobCount: 203 },
  { name: 'Körfez Tesisat', job: 'Su Tesisatı', city: 'İzmir', rating: 4.5, jobCount: 97 },
  { name: 'Aydınlık Elektrik', job: 'Elektrik', city: 'Bursa', rating: 4.9, jobCount: 151 },
  { name: 'Voltaj Elektrik', job: 'Elektrik', city: 'Ankara', rating: 4.4, jobCount: 62 },
  { name: 'Dört Vida Montaj', job: 'Mobilya Montajı', city: 'İstanbul', rating: 4.8, jobCount: 318 },
  { name: 'Sahil Montaj', job: 'Mobilya Montajı', city: 'Antalya', rating: 4.6, jobCount: 75 },
  { name: 'Düz Zemin Parke', job: 'Parke ve Zemin', city: 'İzmir', rating: 4.7, jobCount: 110 },
  { name: 'Liman Zemin', job: 'Parke ve Zemin', city: 'Trabzon', rating: 4.5, jobCount: 43 },
]
