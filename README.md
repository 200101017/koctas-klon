# Koçtaş Ön Yüzü

Web Programlama dersi dönem projesi: [koctas.com.tr](https://www.koctas.com.tr) sitesinin ön yüzünün Nuxt 3 ile yeniden geliştirilmesi.
Eğitim amaçlıdır; gerçek satış, ödeme veya teslimat yapılmaz.

**Neden Koçtaş?** Ürün kataloğu geniş (kategori, marka, kampanya, filtre), ürünlerin seçenekleri var ve hem kargo hem mağazadan
teslim sunuyor. Bu sayede listelemeden çok adımlı ödemeye kadar istenen bütün akışlar aynı sitede uygulanabiliyor.

## Kurulum

Node.js 22.12 veya üstü gerekir.

```bash
npm install
```

İki ayrı terminalde:

```bash
npm run api
```

```bash
npm run dev
```

Site <http://localhost:3000>, API <http://localhost:3001/api> adresinde açılır.

Ürünler, arama ve sepet bu hâliyle çalışır. Giriş, ödeme ve hesap sayfaları için Firebase bilgileri gerekir.
**Teslim edilen klasörde bu bilgiler `.env` dosyasında hazırdır, ek adım gerekmez.** GitHub'dan indirilen kopyada `.env` yoktur; adımlar
depodaki [FIREBASE-KURULUM.md](FIREBASE-KURULUM.md) dosyasındadır. `npm run seed` deneme kullanıcısını ve örnek siparişi oluşturur.

| Komut | İşi |
|---|---|
| `npm test` | Birim testleri (Vitest) |
| `npm run typecheck` | TypeScript denetimi |
| `npm run build` | Üretim sürümü |
| `npm run preview` | Üretim sürümünü açar (`npm run api` çalışıyor olmalı) |
| `npm run generate` | Statik çıktı (**`npm run api` çalışıyor olmalı**; ürün ve kategori sayfaları da üretilir) |

## Teknolojiler

Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript (strict), Pinia, Express 5, Firebase Auth + Firestore, Vitest.

## Klasörler

```text
components/   atoms (15), molecules (43), organisms (60)
layouts/      default, auth, checkout, account
pages/        73 sayfa dosyası
stores/       auth, cart, favorites, catalog, ui, checkout, addresses, orders, reviews, recentlyViewed
composables/  useAuth, useCart, useProducts, useCatalog, useDebounce, useFormValidation, useToast ...
middleware/   auth, guest, cart-not-empty, address-selected
services/     Firebase'e erişen tek yer
plugins/      session.client.ts (oturum ve sepetin yüklenmesi)
server-api/   Express uygulaması ve data/*.json
types/ utils/ config/ tests/ scripts/
```

Bileşen kuralları [AGENTS.md](AGENTS.md), mimari kararlar ve API uçları [PLAN.md](PLAN.md) dosyasında.

## Sayfalar ve render modları

Modlar `nuxt.config.ts` içindeki `routeRules` ile belirlenir.

| Mod | Sayfalar | Gerekçe |
|---|---|---|
| SSR | `/`, `/kategori/[slug]`, `/arama`, `/urun/[id]`, `/markalar`, `/marka/[slug]`, `/kampanyalar`, `/kampanya/[slug]`, `/blog`, `/blog/[slug]`, `/canli-yayin`, `/kundu`, `/destek`, `/surpriz-urun`, `/fatura-sorgulama`, `/tedarikci-basvuru-formu`, `/cerez-tercihleri` | Arama motorları içeriği görmeli, fiyat ve stok güncel olmalı |
| SSG | `/kurumsal/hakkimizda`, `/kurumsal/iletisim`, `/kurumsal/gizlilik-politikasi`, `/kurumsal/iade-kosullari`, `/kurumsal/kullanim-kosullari`, `/sss`, `/hizmetlerimiz`, `/magazalar`, `/kurumsal`, `/kurumsal/[slug]` (34 kısa alt sayfa), `/taksitler`, `/kurumsal/` altında `tedarikci-iliskileri`, `neler-var`, `aydinlatma-metni`, `kisisel-verilerin-korunmasi`, `etik-ilkeler`, `surdurulebilirlik`, `politikalarimiz`, `bilgi-toplumu-hizmetleri`, `kariyer`, `medya-merkezi`; `/toptan-satis`, `/b2b-satis`, `/satici-ol`, `/koctas-fix`, `/koctas-export`, `/yani-basinda`, `/usta-bul`, `/kataloglar`, `/mobil-uygulama` | İçerik nadiren değişir; build sırasında bir kez üretilir |
| CSR | `/giris`, `/kayit`, `/sifre-sifirlama`, `/sepet`, `/odeme/teslimat`, `/odeme/kargo`, `/odeme/kart`, `/siparis-onayi/[id]`, `/hesabim` (`profil`, `siparisler`, `siparisler/[id]`, `adresler`, `favoriler`, `yorumlar`, `kuponlarim`, `sifre`, `mesajlarim`, `iadelerim`, `sorularim`, `satici-degerlendirmelerim`, `montaj-iadelerim`, `hijyen-iadelerim`, `uyeligim`, `tercihlerim`) | Kullanıcıya özeldir, sunucu bu bilgiyi bilmez; aramada çıkması gerekmez |

`error.vue` 404 ve genel hata ekranıdır.

**Pencereler:** mini sepet, mobil menü, mobil filtre paneli, adres ekleme/düzenleme, giriş, hızlı ürün önizleme, değerlendirme yazma, sepete eklendi, üyelik kutlaması, satıcı başvurusu, oyunlar, çerez izni, bildirim.

## Görseller

`assets/images` içindeki fotoğraflar ücretsiz lisanslıdır; kaynak ve lisanslar
[KAYNAKLAR.md](assets/images/KAYNAKLAR.md) dosyasındadır. Koçtaş, kart ve uygulama mağazası logoları SVG olarak yeniden çizildi, Kundu görseli Koçtaş'a aittir;
hepsi yalnızca bu ödev için, öğretim üyesinin izniyle kullanılır. Ürünler, fiyatlar, yorumlar ve mağazalar örnektir.

## Bilinen eksikler

- Ödeme ve teslimat simülasyondur; gerçek para çekilmez, kargo yoktur.
- Sipariş tutarı ve değerlendirme şartı tarayıcıda denetlenir; gerçek bir mağazada bunu sunucu yapmalıdır.
- Mağaza, kurumsal metin ve ürün verileri örnektir; başvuru formları kaydedilmez.
- Canlı yayın sayfasında gerçek video yoktur; Kundu hazır yanıtlarla çalışır.
- Bazı ürünler aynı fotoğrafı paylaşır, dört ürünün fotoğrafı yoktur.

Yapay zeka kullanımı [AI-LOG.md](AI-LOG.md) dosyasında kayıtlıdır.
