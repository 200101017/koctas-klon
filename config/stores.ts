import type { Store } from '~/types/content'

// Örnek mağazalar; adresler gerçek değildir, konumlar ilçenin yaklaşık yeridir
export const storeList: Store[] = [
  { name: 'Koçtaş Ankara Kuzey', city: 'Ankara', district: 'Yenimahalle', address: 'Örnek Mah. Koçtaş Cad. No: 5', latitude: 39.966, longitude: 32.783, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş Ankara Batı', city: 'Ankara', district: 'Etimesgut', address: 'Örnek Mah. Koçtaş Cad. No: 12', latitude: 39.947, longitude: 32.66, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma'] },
  { name: 'Koçtaş Ankara Çankaya Fix', city: 'Ankara', district: 'Çankaya', address: 'Örnek Mah. Koçtaş Cad. No: 19', latitude: 39.893, longitude: 32.855, isFix: true, hours: '10.00 – 21.30', services: ['Montaj'] },
  { name: 'Koçtaş Antalya Sahil', city: 'Antalya', district: 'Konyaaltı', address: 'Örnek Mah. Koçtaş Cad. No: 26', latitude: 36.876, longitude: 30.64, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş Antalya Lara Fix', city: 'Antalya', district: 'Muratpaşa', address: 'Örnek Mah. Koçtaş Cad. No: 33', latitude: 36.862, longitude: 30.745, isFix: true, hours: '10.00 – 21.30', services: ['Montaj'] },
  { name: 'Koçtaş Bursa Merkez', city: 'Bursa', district: 'Nilüfer', address: 'Örnek Mah. Koçtaş Cad. No: 40', latitude: 40.215, longitude: 28.985, hours: '10.00 – 22.00', services: ['Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş Bursa Kuzey', city: 'Bursa', district: 'Osmangazi', address: 'Örnek Mah. Koçtaş Cad. No: 47', latitude: 40.262, longitude: 29.06, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş Bursa Görükle Fix', city: 'Bursa', district: 'Nilüfer', address: 'Örnek Mah. Koçtaş Cad. No: 54', latitude: 40.228, longitude: 28.845, isFix: true, hours: '10.00 – 21.30', services: ['Montaj'] },
  { name: 'Koçtaş İstanbul Anadolu', city: 'İstanbul', district: 'Ümraniye', address: 'Örnek Mah. Koçtaş Cad. No: 61', latitude: 41.026, longitude: 29.125, hours: '10.00 – 22.00', services: ['Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş İstanbul Avrupa', city: 'İstanbul', district: 'Bakırköy', address: 'Örnek Mah. Koçtaş Cad. No: 68', latitude: 40.985, longitude: 28.872, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş İstanbul Kadıköy Fix', city: 'İstanbul', district: 'Kadıköy', address: 'Örnek Mah. Koçtaş Cad. No: 75', latitude: 40.985, longitude: 29.045, isFix: true, hours: '10.00 – 21.30', services: ['Montaj'] },
  { name: 'Koçtaş İstanbul Beylikdüzü', city: 'İstanbul', district: 'Beylikdüzü', address: 'Örnek Mah. Koçtaş Cad. No: 82', latitude: 41.003, longitude: 28.65, hours: '10.00 – 22.00', services: ['Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş İzmir Körfez', city: 'İzmir', district: 'Karşıyaka', address: 'Örnek Mah. Koçtaş Cad. No: 89', latitude: 38.468, longitude: 27.112, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
  { name: 'Koçtaş İzmir Bornova', city: 'İzmir', district: 'Bornova', address: 'Örnek Mah. Koçtaş Cad. No: 96', latitude: 38.462, longitude: 27.216, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma'] },
  { name: 'Koçtaş İzmir Balçova Fix', city: 'İzmir', district: 'Balçova', address: 'Örnek Mah. Koçtaş Cad. No: 103', latitude: 38.39, longitude: 27.05, isFix: true, hours: '10.00 – 21.30', services: ['Montaj'] },
  { name: 'Koçtaş Trabzon Liman', city: 'Trabzon', district: 'Ortahisar', address: 'Örnek Mah. Koçtaş Cad. No: 110', latitude: 40.998, longitude: 39.745, hours: '10.00 – 22.00', services: ['Montaj', 'Boya Karıştırma', 'Ölçüye Göre Kesim'] },
]
