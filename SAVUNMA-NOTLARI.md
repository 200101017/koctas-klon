# Savunma Çalışma Notları

Amaç ezberlemek değil: her başlıkta yazan dosyayı aç, kodu satır satır oku, sonra kendi cümlenle anlat.

## 1. Bir isteğin yolu: kategori sayfası

1. `/kategori/mobilya` açılır, `pages/kategori/[slug].vue` çalışır. `[slug]` yerine `mobilya` gelir.
2. Sayfa `composables/useProducts.ts` ile ürünleri ister; o da `useCatalog.ts` üzerinden Express'e gider.
3. `server-api/routes/products.ts` isteği alır, `server-api/productQuery.ts` JSON verisini süzer, sıralar ve sayfalara böler.
4. Sayfa SSR olduğu için bu işlem sunucuda biter; tarayıcıya dolu HTML gelir.
5. Filtre seçilince adres değişir (`?brand=evora`). `useProducts` adresi izlediği için liste yenilenir.

**Neden filtreler adreste?** Sayfa yenilenince veya bağlantı paylaşılınca aynı sonuç açılsın diye.

## 2. SSR, SSG, CSR (`nuxt.config.ts` → `routeRules`)

- **SSR:** HTML her istekte sunucuda üretilir. Ürün ve kategori: arama motoru görmeli, fiyat güncel olmalı.
- **SSG:** HTML build sırasında bir kez üretilir. Hakkımızda, SSS: nadiren değişir.
- **CSR:** Sayfa tarayıcıda oluşur. Sepet ve hesap: kişiye özeldir, sunucu bilmez.

**Hydration nedir?** Sunucudan gelen hazır HTML'e tarayıcıda Vue'nun bağlanmasıdır. İki tarafın çıktısı aynı olmalıdır.
Sepet yalnızca tarayıcıda bilindiği için `plugins/session.client.ts`, SSR sayfalarında onu `onNuxtReady` sonrasında okur.

## 3. Atomic Design (`components/`)

| Katman | Örnek | Kural |
|---|---|---|
| Atom | `BaseButton` | Başka bileşen, store, API yok |
| Molecule | `ProductCard` | Yalnızca prop ve emit; store yok |
| Organism | `ProductListing` | Store ve composable kullanabilir |
| Template | `layouts/checkout.vue` | Yerleşim ve slot |
| Page | `pages/sepet.vue` | Veriyi çeker, organism'leri dizer |

**Örnek:** `ProductCard` hızlı bakışı kendisi açmaz, `quickView` olayı gönderir. Olayı dinleyen `ProductSlider`, ürünün id'sini
`ui` store'una yazar; `QuickViewModal` bunu görüp açılır.

## 4. Store ve composable farkı

- **Store** (`stores/cart.ts`): paylaşılan durum ve onu değiştiren işlemler.
- **Composable** (`composables/useCart.ts`): birden çok store'u veya servisi birleştiren mantık. Örneğin ürünü sepete ekler ve mini sepeti açar.

## 5. Giriş ve sepetin birleşmesi

1. `LoginForm` → `useAuth().login()` → `services/auth.ts` → Firebase.
2. `openAccount()` profili, kayıtlı sepeti ve favorileri Firestore'dan okur.
3. Misafir sepeti `cart.merge()` ile hesaptakine eklenir, tarayıcıdaki kopya silinir.
4. Bundan sonra sepet her değiştiğinde `session.client.ts` onu Firestore'a yazar.

**`whenReady()` neden var?** Sayfa yenilenince eski oturumun okunması biraz sürer. Middleware beklemeseydi giriş yapmış kullanıcı da
giriş sayfasına atılırdı.

## 6. Ödeme akışı

`/sepet` → `/odeme/teslimat` → `/odeme/kargo` → `/odeme/kart` → `/siparis-onayi/[id]`

- `middleware/` sırayı korur: `auth` (giriş şart), `cart-not-empty` (sepet dolu olmalı), `address-selected` (adres seçilmiş olmalı).
- Tutar tek yerde hesaplanır: `utils/orderSummary.ts`.
- Kart numarası Luhn algoritmasıyla denetlenir (`utils/validators.ts`), yalnızca son dört hane saklanır.
- Sepet, sipariş kaydedildikten **sonra** boşaltılır; hata olursa ürünler kaybolmaz.

## 7. Güvenlik kuralları (`firestore.rules`)

Firebase'e tarayıcıdan ulaşılır, yani arayüzdeki kontroller aşılabilir. Asıl korumayı kurallar yapar:

- `isUser(uid)`: istek yapan kişi, kaydın sahibi mi?
- Sipariş oluşturulduktan sonra yalnızca `status` alanı, yalnızca `preparing` → `cancelled` olarak değişebilir.
- Yorumun id'si `kullanıcı_ürün` biçimindedir; bu yüzden kişi bir ürüne tek yorum yazabilir.

**Bilinen sınır:** Tutar tarayıcıda hesaplanır, kurallar doğruluğunu denetleyemez. Gerçek mağazada bunu sunucu yapar.

**Firebase API anahtarı neden tarayıcıda görünüyor?** Bu değer projeyi tanıtır, yetki vermez. Yetkiyi güvenlik kuralları belirler.

## 8. Canlı değişiklik alıştırmaları

Önce kendin dene, sonra değişikliği geri al.

1. Ana rengi değiştir: `assets/css/main.css` → `--color-primary`.
2. Yeni promosyon kodu ekle: `utils/orderSummary.ts` → `coupons`.
3. SSS'ye soru ekle: `config/faq.ts`.
4. Üst menüye bağlantı ekle: `config/navigation.ts` → `topBarLinks`.
5. Sayfa başına ürün sayısını değiştir: `server-api/productQuery.ts` → `readInteger(query, 'pageSize', 24)`.
6. Şifre kuralını 10 karakter yap: `utils/validators.ts` → `newPassword`. Sonra `npm test` çalıştır; testin neden kaldığını açıkla.
7. Ürün kartına stok uyarısı ekle: `components/molecules/ProductCard.vue`, `product.stock <= 5`.

## 9. Sorulabilecek sorular

- `ref` ile `computed` farkı nedir? `stores/cart.ts` içinde `items` ve `count` üzerinden anlat.
- `useAsyncData` neden `$fetch`'in tek başına kullanılmasından iyidir? (Sunucuda alınan veri tarayıcıda ikinci kez istenmez.)
- `defineProps`, `defineEmits` ve `defineModel` ne yapar? `QuantitySelector.vue` üzerinden göster.
- API'ye ulaşılamazsa ne olur? (`utils/pageError.ts`: kayıt yoksa 404, API kapalıysa 503.)
- Yapay zekayı nasıl kullandın, neyi düzelttirdin? (`AI-LOG.md` ve `RAPOR.md`)
