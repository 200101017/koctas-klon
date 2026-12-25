import type { Store } from '~/types/content'

// Örnek mağazalar; gerçek adres değildir
export const storeList: Store[] = [
  { name: 'Ankara Kuzey', city: 'Ankara', district: 'Yenimahalle', hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma'] },
  { name: 'Ankara Batı', city: 'Ankara', district: 'Etimesgut', hours: '10.00 – 22.00', services: ['Ölçüye Göre Kesim'] },
  { name: 'Antalya Sahil', city: 'Antalya', district: 'Konyaaltı', hours: '10.00 – 22.00', services: ['Montaj', 'Bahçe'] },
  { name: 'Bursa Merkez', city: 'Bursa', district: 'Nilüfer', hours: '10.00 – 21.30', services: ['Montaj', 'Ölçüye Göre Kesim'] },
  { name: 'İstanbul Anadolu', city: 'İstanbul', district: 'Ümraniye', hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'İstanbul Avrupa', city: 'İstanbul', district: 'Bakırköy', hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma'] },
  { name: 'İzmir Körfez', city: 'İzmir', district: 'Karşıyaka', hours: '10.00 – 22.00', services: ['Bahçe', 'Boya Karıştırma'] },
  { name: 'Trabzon Liman', city: 'Trabzon', district: 'Ortahisar', hours: '10.00 – 21.30', services: ['Montaj'] },
]
