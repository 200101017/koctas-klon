# Ajan Kuralları

Eğitim amaçlı Koçtaş ön yüz klonu. Sayfa listesi ve mimari kararlar `PLAN.md` dosyasındadır; önce onu oku.

## Teknoloji yığını

Nuxt 3, Vue 3 (Composition API), TypeScript (strict), Pinia, Express (yerel JSON API), Firebase Auth + Firestore.

## Atomic Design

- **Atom:** başka bileşen, store veya API kullanmaz.
- **Molecule:** atomları birleştirir. Yalnızca prop ve emit ile çalışır, store'a erişmez.
- **Organism:** bağımsız arayüz bölümü. Store ve composable kullanabilir.
- **Layout:** yalnızca yerleşim ve slot. Veri çekmez.
- **Page:** veriyi `useAsyncData` / `useFetch` ile çeker, organism'leri dizer.
- Alt katman üst katmanı içe aktaramaz.

## İsimlendirme

- Bileşen: PascalCase (`ProductCard.vue`). Atomlar `Base` ile başlar.
- Composable: `useXxx.ts`. Store: `useXxxStore`.
- Kod İngilizce; rota adları ve arayüz metinleri Türkçe.

## TypeScript

- `any` yasak. Bilinmeyen veri için `unknown` kullan ve daralt.
- Ortak tipler `types/` klasöründe durur.
- Prop ve emit'ler tipli yazılır: `defineProps<...>()`, `defineEmits<...>()`.

## Veri

- Herkese açık katalog verisi Express'ten, kullanıcıya özel veri Firebase'den gelir.
- Firebase'e yalnızca `services/` klasöründen erişilir; bileşenler composable kullanır.
- Veri çeken her sayfada yükleme, hata ve boş durum ekranı bulunur.

## Yapılmaması gerekenler

- Options API kullanma.
- `json-server` gibi hazır API araçları kullanma.
- Koçtaş'ın fotoğraflarını veya metinlerini kopyalama; sitesine otomatik istek atma. Logo, Kundu görseli ve ana sayfadaki tanıtım yazısı istisnadır: öğretim üyesi izin verdi (öğrencinin aktardığı).
- Gizli anahtar isteme, okuma veya koda yazma. `.env` dosyasını açma; yalnızca `.env.example` düzenlenir.
- Var olduğunu doğrulamadığın paket veya API kullanma.
- Gerçek ödeme entegrasyonu ekleme.

## Çalışma biçimi

- Büyük özellikte önce plan yaz, öğrencinin onayını bekle.
- Kod çalıştırılıp denenmeden commit edilmez. Commit'ler küçük ve tek konulu olur.
- Önemli her adımdan sonra `AI-LOG.md` dosyasına kayıt ekle. Değerlendirme doğrulanmış sonuca dayanır; öğrencinin söylemediği bir görüşü ona ait gibi yazma.
