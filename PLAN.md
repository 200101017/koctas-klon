# Koçtaş Ön Yüz Klonu: Proje Planı

Hedef site: koctas.com.tr (öğretim üyesi onayı: **bekleniyor**)

## 1. Tasarım notları

Siteye normal ziyaretçi olarak bakılarak çıkarıldı (25.12.2026).

- Yazı tipi Roboto, gövde 14px, metin rengi `#444444`, ana renk turuncu (yaklaşık `#EC6E2F`, ekran görüntüsünden).
- **Header (masaüstü):** ince üst bağlantı çubuğu; logo, geniş arama, konum, giriş, sepet; altta "Tüm Kategoriler" ve öne çıkan bağlantılar.
- **Header (mobil):** hamburger menü, logo, ikonlar; arama ayrı satırda.
- **Ana sayfa:** sekmeli kampanya slider'ı (solda metin, sağda görsel, altta küçük resimler), kategori kartları, "Çok Satan Ürünler" kaydırıcısı.
- **Listeleme:** breadcrumb, solda açılır kapanır filtreler (kategori, fiyat, satıcı), toplam ürün etiketi, sıralama, masaüstünde 4 sütun.
- **Ürün kartı:** rozet, görsel, puan, kalın marka + ad, fiyat, yeşil "Sepette" fiyatı, mavi "Kargo Bedava".
- **Ürün detay:** solda küçük resimler ve galeri; sağda ad, kod, puan, fiyat, satıcı, teslimat, adet, "Sepete Ekle", favori.
- **Sepet/ödeme:** sade header ve üç adım: Sepetim, Teslimat, Ödeme.
- **Giriş:** "Giriş Yap / Yeni Üyelik" sekmeli kart, yanında tanıtım metni.

Ödeme adımları, hesap içi sayfalar ve ürün varyantları incelenmedi (giriş gerektiriyor veya henüz bakılmadı).
O bölümlere gelince öğrenci kendi hesabıyla bakıp not ekleyecek.

## 2. Sayfa envanteri (31 dosya, asgari 15)

| # | Dosya (`pages/`) | Sayfa | Mod | Layout |
|---|---|---|---|---|
| 1 | `index.vue` | Ana sayfa | SSR | default |
| 2 | `kategori/[slug].vue` | Kategori listeleme | SSR | default |
| 3 | `arama.vue` | Arama sonuçları | SSR | default |
| 4 | `urun/[id].vue` | Ürün detay | SSR | default |
| 5 | `markalar.vue` | Tüm markalar | SSR | default |
| 6 | `marka/[slug].vue` | Marka sayfası | SSR | default |
| 7 | `kampanyalar.vue` | Kampanya listesi | SSR | default |
| 8 | `kampanya/[slug].vue` | Kampanya detay | SSR | default |
| 9 | `kurumsal/hakkimizda.vue` | Hakkımızda | SSG | default |
| 10 | `kurumsal/iletisim.vue` | İletişim | SSG | default |
| 11 | `kurumsal/gizlilik-politikasi.vue` | Gizlilik politikası | SSG | default |
| 12 | `kurumsal/iade-kosullari.vue` | İade ve değişim | SSG | default |
| 13 | `kurumsal/kullanim-kosullari.vue` | Kullanım koşulları | SSG | default |
| 14 | `sss.vue` | SSS / Yardım | SSG | default |
| 15 | `hizmetlerimiz.vue` | Hizmetlerimiz | SSG | default |
| 16 | `magazalar.vue` | Mağazalar | SSG | default |
| 17 | `giris.vue` | Giriş | CSR | auth |
| 18 | `kayit.vue` | Kayıt | CSR | auth |
| 19 | `sifre-sifirlama.vue` | Şifre sıfırlama | CSR | auth |
| 20 | `sepet.vue` | Sepet | CSR | checkout |
| 21 | `odeme/teslimat.vue` | Ödeme 1: adres | CSR | checkout |
| 22 | `odeme/kargo.vue` | Ödeme 2: kargo | CSR | checkout |
| 23 | `odeme/kart.vue` | Ödeme 3: kart (simülasyon) | CSR | checkout |
| 24 | `siparis-onayi/[id].vue` | Sipariş onayı | CSR | checkout |
| 25 | `hesabim.vue` | Hesap üst rotası (iç içe) | CSR | account |
| 26 | `hesabim/profil.vue` | Profilim | CSR | account |
| 27 | `hesabim/siparisler/index.vue` | Siparişlerim | CSR | account |
| 28 | `hesabim/siparisler/[id].vue` | Sipariş detayı | CSR | account |
| 29 | `hesabim/adresler.vue` | Adreslerim | CSR | account |
| 30 | `hesabim/favoriler.vue` | Favorilerim | CSR | account |
| 31 | `hesabim/yorumlar.vue` | Değerlendirmelerim | CSR | account |

Toplam: SSR 8, SSG 8, CSR 15. Ayrıca `error.vue` hem 404 hem genel hata ekranını gösterir.

### Ek sayfalar

Koçtaş'ta bulunan diğer sayfalar. Metinleri örnektir; tanıtım sayfaları `LandingPage`, bilgi sayfaları `InfoPage` bileşenini kullanır.
Kurumsal bölümünün kısa alt sayfaları `config/corporate.ts` verisinden tek dosyayla (`kurumsal/[slug].vue`) üretilir.

- **SSG:** kariyer, medya merkezi, aydınlatma metni, kişisel veriler, etik ilkeler, sürdürülebilirlik, politikalarımız, bilgi toplumu, toptan satış, B2B, satıcı ol, Koçtaş Fix, Export, yanı başında, usta bul, kataloglar, mobil uygulama, taksitler, tedarikçi ilişkileri, neler var, kurumsal alt sayfalar
- **SSR:** blog (liste ve yazı), canlı yayın, asistan, destek, sürpriz ürün, fatura sorgulama, tedarikçi başvuru, çerez tercihleri
- **CSR:** kuponlar, şifre, mesajlar, iadeler, satıcı soruları ve değerlendirmeleri, montaj ve hijyen iadeleri, üyeliğim, tercihlerim

Yukarıdaki 31 sayfanın tamamı yapıldı.

**Pencereler:** mini sepet, mobil menü, mobil filtre paneli, adres ekle/düzenle, giriş modalı, hızlı ürün önizleme, toast, konum seçimi.

## 3. Bileşenler

İlk plandır. Şu anki sayılar: 15 atom, 35 molecule, 54 organism.

- **Atom (16):** BaseButton, BaseInput, BaseSelect, BaseCheckbox, BaseRadio, BaseBadge, BaseIcon, BaseImage, BaseSpinner, BaseSkeleton, BaseTag, BaseLabel, BasePrice, BaseRating, BaseDivider, BaseLogo
- **Molecule (14):** SearchBar, ProductCard, ProductPrice, QuantitySelector, FormField, AppBreadcrumb, CartItem, PriceRangeFilter, FilterGroup, SortSelect, AppPagination, AddressCard, ReviewItem, EmptyState
- **Organism (15):** AppHeader, AppFooter, MegaMenu, MobileMenu, HeroCarousel, ProductGrid, ProductSlider, FilterSidebar, ProductGallery, MiniCart, CheckoutSummary, AddressModal, LoginModal, QuickViewModal, ToastContainer
- **Layout (4):** default, auth, checkout, account

## 4. Mantık katmanı

- **Store (10):** auth, cart, favorites, catalog, ui, checkout, addresses, orders, reviews, recentlyViewed
- **Composable (13):** useAuth, useCart, useProducts, useCatalog, useDebounce, useFormValidation, useToast, useOrders, useAddresses, useReviews, useIsPast, useCookieConsent, useDailyGames
- **Servis:** `services/` Firebase'e erişen tek yerdir (`firebase`, `auth`, `userData`); yalnızca tarayıcıda, gerektiğinde yüklenir
- **Middleware (4):** auth, guest, cart-not-empty, address-selected
- **Tip (en az 12):** Product, ProductVariant, Category, Brand, Campaign, Banner, CartItem, Order, OrderStatus, User, Address, Review, ApiResponse, PaginatedResponse

## 5. Express API (port 3001, 17 uç) — yapıldı

Kod `server-api/`, veri `server-api/data/*.json`. Çalıştırma: `npm run api`.

| Uç (`/api` altında) | Ne döner |
|---|---|
| `/home` | Ana sayfanın tüm bölümleri |
| `/products` | Filtre, sıralama ve sayfalama ile ürün listesi |
| `/products/best-sellers`, `/products/new` | İlk 12 ürün |
| `/products/:id`, `/products/:id/similar` | Ürün detayı, benzer ürünler |
| `/products/:id/reviews`, `/products/:id/bought-together` | Yorumlar, birlikte alınanlar |
| `/categories`, `/categories/:slug` | Kategori ağacı, tek kategori |
| `/brands`, `/brands/:slug` | Markalar |
| `/campaigns`, `/campaigns/:slug` | Kampanyalar; `filter` alanı `/products` ucuna verilir |
| `/banners` | Slider içeriği |
| `/blog`, `/blog/:slug` | Yazı listesi, tek yazı |
| `POST /applications` | Başvuru formunu denetler, numara döner; kaydetmez |
| `/search`, `/search/suggestions` | Arama ve öneriler (`q` zorunlu) |

`/products` ve `/search` parametreleri: `q`, `category`, `brand` (virgülle birden çok), `minPrice`, `maxPrice`,
`minRating`, `freeShipping`, `discounted`, `inStock`, `ids` (virgülle birden çok), `sort`, `page`, `pageSize` (en çok 60).

Hatalar her uçta aynı biçimdedir: `{ "error": { "code": "NOT_FOUND", "message": "..." } }` (400, 404, 500).

Veri: 143 ürün, 12 kategori, 34 marka. Fiyat, puan ve yorumlar uydurmadır.

## 6. Firestore

`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`. Kullanıcı yalnızca kendi kaydına yazar;
ürün sayfasında görünmesi için yorumlar herkese açık okunur. Kurallar `firestore.rules`, kurulum `FIREBASE-KURULUM.md` dosyasında.

Misafirin sepeti ve favorileri tarayıcıda durur, giriş yapınca hesaba katılır. Sipariş tutarı tarayıcıda hesaplanır;
kurallar tutarın doğruluğunu denetleyemez (gerçek bir mağazada bunu sunucu yapmalıdır). Yorum için satın alma şartı da
yalnızca arayüzdedir.

## 7. Dikkat edilecekler

- `nuxt generate` bağlantıları izleyip SSR sayfalarını da üretir; Express API o sırada açık olmalıdır, yoksa komut hata verir.
- Sepet ve giriş durumu yalnızca tarayıcıda bilinir. Header'da bunlar SSR'da gösterilirse hidrasyon hatası çıkar, `<ClientOnly>` kullanılacak.
- Proje Nuxt 3 ile kurulacak (belge öyle istiyor), Nuxt 4 değil.

## 8. Yapım sırası

1. Nuxt iskeleti, TypeScript strict, klasörler, `routeRules`
2. Express API ve örnek veri
3. Atom ve molecule bileşenleri
4. Header, footer, layout'lar
5. Ana sayfa, listeleme, arama, ürün detay — yapıldı
6. Firebase Auth ve Firestore kuralları — yapıldı
7. Sepet, ödeme, sipariş — yapıldı
8. Hesap sayfaları ve giriş penceresi — yapıldı.
9. Hızlı bakış, statik sayfalar, SEO, hata ekranları, birim testleri — yapıldı
10. README ve rapor taslağı — yapıldı. Demo videosu (`VIDEO-PLANI.md`) ve Git geçmişi kaldı
