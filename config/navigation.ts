import type { NavGroup, NavLink } from '~/types/navigation'

export const topBarLinks: NavLink[] = [
  { label: 'Toptan Satış', to: '/toptan-satis', icon: 'card' },
  { label: 'Hizmetlerimiz', to: '/hizmetlerimiz', icon: 'tools' },
  { label: 'Yaşayan Evler Blog', to: '/blog', icon: 'home' },
  { label: 'Mağazalar', to: '/magazalar', icon: 'map' },
  { label: "Koçtaş'ta Satıcı Ol", to: '/satici-ol', icon: 'store' },
  { label: 'Sipariş Takip', to: '/hesabim/siparisler', icon: 'truck' },
]

export const mainLinks: NavLink[] = [
  { label: 'Turuncu Trend Alarmı 🚨', to: '/kampanya/trend-urunler', color: 'var(--color-primary)' },
  { label: 'Yeni Ürünler 🔔', to: '/kampanya/yeni-urunler' },
  { label: 'Koçtaş Outlet ⭐', to: '/kampanya/outlet', color: 'var(--color-info)' },
  { label: 'Çok Satanlar ✨', to: '/kampanya/cok-satanlar' },
  { label: 'Öne Çıkan Markalar 🧡', to: '/markalar' },
]

const toLinks = (base: string, items: [string, string][]): NavLink[] =>
  items.map(([label, slug]) => ({ label, to: `${base}/${slug}` }))

export const footerGroups: NavGroup[] = [
  {
    title: 'Popüler Kategoriler',
    links: [
      ...toLinks('/kategori', [
        ['Mobilya', 'mobilya'],
        ['Bahçe ve Balkon', 'bahce-ve-balkon'],
        ['Isıtma ve Soğutma', 'isitma-ve-sogutma'],
        ['Banyo', 'banyo'],
        ['Mutfak', 'mutfak'],
        ['Dekorasyon ve Ev Gereçleri', 'dekorasyon-ve-ev-gerecleri'],
        ['Aydınlatma ve Elektrik', 'aydinlatma-ve-elektrik'],
        ['Ahşap ve İnşaat', 'ahsap-ve-insaat'],
        ['Hırdavat El Aletleri ve Oto', 'hirdavat-el-aletleri-ve-oto'],
        ['Elektrikli El Aletleri', 'elektrikli-el-aletleri'],
        ['Elektronik', 'elektronik'],
      ]),
      { label: 'Şahane Cuma', to: '/kampanya/sahane-cuma' },
    ],
  },
  {
    title: 'Popüler Markalar',
    links: [
      ...toLinks('/marka', [
        ['Çanakkale Seramik', 'canakkale-seramik'],
        ['Yurtbay Seramik', 'yurtbay-seramik'],
        ['Marshall', 'marshall'],
        ['Kale Kilit', 'kale-kilit'],
        ['Kalekim', 'kalekim'],
        ['Dyo', 'dyo'],
        ['Viko', 'viko'],
        ['Vileda', 'vileda'],
        ['Polisan', 'polisan'],
        ['Dewalt', 'dewalt'],
      ]),
      { label: 'Tüm Markalar', to: '/markalar', bold: true },
    ],
  },
  {
    title: 'Koçtaş',
    links: [
      { label: 'Hizmetler', to: '/hizmetlerimiz' },
      { label: 'Yanı Başında', to: '/yani-basinda' },
      { label: 'Usta Bul', to: '/usta-bul' },
      { label: 'Yaşayan Evler Blog', to: '/blog' },
      { label: 'Toptan Satış', to: '/toptan-satis' },
      { label: 'Koçtaş Fix', to: '/koctas-fix' },
      { label: 'B2B Satış', to: '/b2b-satis' },
      { label: 'Koçtaş Export', to: '/koctas-export' },
      { label: 'Tedarikçi Başvuru Formu', to: '/tedarikci-basvuru-formu' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/kurumsal/hakkimizda' },
      { label: 'Kariyer', to: '/kurumsal/kariyer' },
      { label: 'Medya Merkezi', to: '/kurumsal/medya-merkezi' },
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'Kataloglar', to: '/kataloglar' },
    ],
  },
  {
    title: 'Politikalarımız',
    links: [
      { label: 'Müşteri Aydınlatma Metni', to: '/kurumsal/aydinlatma-metni' },
      { label: 'Kişisel Verilerin Korunması', to: '/kurumsal/kisisel-verilerin-korunmasi' },
      { label: 'İade & İptal Politikası', to: '/kurumsal/iade-kosullari' },
      { label: 'Gizlilik Politikası', to: '/kurumsal/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kurumsal/kullanim-kosullari' },
      { label: 'Etik İlkeler', to: '/kurumsal/etik-ilkeler' },
      { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
      { label: 'Tüm Politikalarımız', to: '/kurumsal/politikalarimiz', bold: true },
    ],
  },
  {
    title: 'Diğer',
    links: [
      { label: 'İletişim', to: '/kurumsal/iletisim' },
      { label: 'Fatura Sorgulama', to: '/fatura-sorgulama' },
      { label: 'Sıkça Sorulan Sorular', to: '/sss' },
      { label: 'Bilgi Toplumu Hizmetleri', to: '/kurumsal/bilgi-toplumu-hizmetleri' },
      { label: 'Çerez Tercihlerini Değiştir', to: '/cerez-tercihleri' },
    ],
  },
]

export const otherCategories: NavLink[] = toLinks('/kategori', [
  ['Astarlar', 'astarlar'],
  ['Dış Cephe Boyalar', 'dis-cephe-boyalar'],
  ['İç Cephe Boyalar', 'ic-cephe-boyalar'],
  ['Kapı Boyası', 'kapi-boyasi'],
  ['Metal Boyaları', 'metal-boyalari'],
  ['Sprey Boya', 'sprey-boya'],
  ['Tavan Boyaları', 'tavan-boyalari'],
  ['Yağlı Boyalar', 'yagli-boyalar'],
  ['Boya Rulosu', 'boya-rulosu'],
  ['Vernik', 'vernik'],
  ['Ahşap Boyaları', 'ahsap-boyalari'],
  ['Akrilik Boyalar', 'akrilik-boyalar'],
  ['Cam ve Seramik Boyaları', 'cam-ve-seramik-boyalari'],
  ['Kumaş Boyaları', 'kumas-boyalari'],
  ['Alçı', 'alci'],
  ['Cam Tuğla', 'cam-tugla'],
  ['Isı Yalıtım Malzemeleri', 'isi-yalitim-malzemeleri'],
  ['Ses Yalıtım Malzemeleri', 'ses-yalitim-malzemeleri'],
  ['Su Yalıtım Malzemeleri', 'su-yalitim-malzemeleri'],
  ['Derz Dolgu', 'derz-dolgu'],
])

/** Hesap sayfalarının yan menüsü */
export const accountLinks: NavLink[] = [
  { label: 'Siparişlerim', to: '/hesabim/siparisler', crumb: 'Sipariş Geçmişi' },
  { label: 'Üyelik Bilgilerim', to: '/hesabim/profil', crumb: 'Profil' },
  { label: 'İndirim Kuponlarım', to: '/hesabim/kuponlarim', crumb: 'Kuponlar' },
  { label: 'Favori Listelerim', to: '/hesabim/favoriler' },
  { label: 'Ürün Değerlendirmelerim', to: '/hesabim/yorumlar' },
  { label: 'Satıcı Değerlendirmelerim', to: '/hesabim/satici-degerlendirmelerim' },
  { label: 'Satıcı Sorularım', to: '/hesabim/sorularim' },
  { label: 'Koçtaş Mesajlarım', to: '/hesabim/mesajlarim' },
  { label: 'İadelerim / İptallerim', to: '/hesabim/iadelerim' },
  { label: 'Montaj & Keşif İadelerim', to: '/hesabim/montaj-iadelerim' },
  { label: 'Hijyen & Hizmet & Çiçek İadelerim', to: '/hesabim/hijyen-iadelerim' },
  { label: 'Adres Bilgilerim', to: '/hesabim/adresler' },
  { label: 'Şifre İşlemlerim', to: '/hesabim/sifre' },
]

/** Üst menüde "Hesabım" üzerine gelince açılan kısa liste */
export const accountMenuLinks: NavLink[] = [
  { label: 'Siparişlerim', to: '/hesabim/siparisler' },
  { label: 'Favori Listelerim', to: '/hesabim/favoriler' },
  { label: 'Satıcı Sorularım', to: '/hesabim/sorularim' },
  { label: 'İndirim Kuponlarım', to: '/hesabim/kuponlarim' },
  { label: 'Üyelik Bilgilerim', to: '/hesabim/profil' },
  { label: 'Ürün Değerlendirmelerim', to: '/hesabim/yorumlar' },
]

export const infoLinks: NavLink[] = [
  { label: 'Hakkımızda', to: '/kurumsal/hakkimizda' },
  { label: 'İletişim', to: '/kurumsal/iletisim' },
  { label: 'Sıkça Sorulan Sorular', to: '/sss' },
  { label: 'Hizmetlerimiz', to: '/hizmetlerimiz' },
  { label: 'Mağazalar', to: '/magazalar' },
  { label: 'İade ve Değişim', to: '/kurumsal/iade-kosullari' },
  { label: 'Gizlilik Politikası', to: '/kurumsal/gizlilik-politikasi' },
  { label: 'Kullanım Koşulları', to: '/kurumsal/kullanim-kosullari' },
]
