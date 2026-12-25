import { corporatePages } from './config/corporate'

// İçeriği nadiren değişen bilgilendirme sayfaları (SSG)
const staticPages = [
  ...corporatePages.map((page) => `/kurumsal/${page.slug}`),
  '/kurumsal',
  '/kurumsal/tedarikci-iliskileri',
  '/kurumsal/neler-var',
  '/taksitler',
  '/kurumsal/hakkimizda',
  '/kurumsal/iletisim',
  '/kurumsal/gizlilik-politikasi',
  '/kurumsal/iade-kosullari',
  '/kurumsal/kullanim-kosullari',
  '/kurumsal/aydinlatma-metni',
  '/kurumsal/kisisel-verilerin-korunmasi',
  '/kurumsal/etik-ilkeler',
  '/kurumsal/surdurulebilirlik',
  '/kurumsal/politikalarimiz',
  '/kurumsal/bilgi-toplumu-hizmetleri',
  '/kurumsal/kariyer',
  '/kurumsal/medya-merkezi',
  '/hizmetlerimiz',
  '/magazalar',
  '/sss',
  '/toptan-satis',
  '/b2b-satis',
  '/satici-ol',
  '/koctas-fix',
  '/koctas-export',
  '/yani-basinda',
  '/usta-bul',
  '/kataloglar',
  '/mobil-uygulama',
]

// Kullanıcıya özel sayfalar (CSR)
const clientPages = [
  '/giris',
  '/kayit',
  '/sifre-sifirlama',
  '/sepet',
  '/odeme/**',
  '/siparis-onayi/**',
  '/hesabim',
  '/hesabim/**',
]

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,
  modules: ['@pinia/nuxt'],
  css: [
    '@fontsource/roboto/400.css',
    '@fontsource/roboto/500.css',
    '@fontsource/roboto/700.css',
    '@fontsource/roboto/900.css',
    '~/assets/css/main.css',
  ],

  // pathPrefix: false -> atoms/BaseLogo.vue bileşeni <BaseLogo> olarak kullanılır
  components: [{ path: '~/components', pathPrefix: false }],

  // JS ve CSS dosyaları build sırasında sıkıştırılır
  nitro: { compressPublicAssets: true },

  typescript: { strict: true },

  // NUXT_PUBLIC_API_BASE ortam değişkeniyle değiştirilebilir
  // Firebase değerleri .env dosyasından gelir (NUXT_PUBLIC_FIREBASE_...)
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebase: { apiKey: '', authDomain: '', projectId: '', appId: '', emulator: false },
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Koçtaş',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  // Sayfa bazlı render modları (gerekçeler PLAN.md dosyasında).
  // Burada olmayan sayfalar varsayılan olarak SSR çalışır.
  routeRules: {
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/arama': { ssr: true },
    '/urun/**': { ssr: true },
    '/markalar': { ssr: true },
    '/marka/**': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/blog/**': { ssr: true },
    '/kundu': { ssr: true },
    '/asistan': { redirect: '/kundu' },
    ...Object.fromEntries(staticPages.map((path) => [path, { prerender: true }])),
    ...Object.fromEntries(clientPages.map((path) => [path, { ssr: false }])),
  },
})
