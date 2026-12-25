import type { CorporatePage } from '../types/content'
import type { NavLink } from '../types/navigation'

// Kurumsal bölümünün kısa alt sayfaları. Metinler örnektir; gerçek şirket belgesi değildir
export const corporatePages: CorporatePage[] = [
  {
    slug: 'bagis-ve-sponsorluk-politikasi',
    title: 'Bağış ve Sponsorluk Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Bağış ve sponsorluk kararlarının açık ve kayıtlı biçimde verilmesini sağlar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Her destek yazılı onayla verilir.', 'Siyasi amaçlı bağış yapılmaz.', 'Destek karşılığında ticari ayrıcalık beklenmez.'] },
    ],
  },
  {
    slug: 'hediye-ve-agirlama-politikasi',
    title: 'Hediye ve Ağırlama Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Hediye ve davetlerin iş kararlarını etkilemesini önler.'] },
      { title: 'Uyguladığımız kurallar', items: ['Nakit veya nakde çevrilebilen hediye kabul edilmez.', 'Küçük değerli tanıtım ürünleri dışındaki hediyeler bildirilir.', 'Tedarikçi seçimi sırasında hiçbir davet kabul edilmez.'] },
    ],
  },
  {
    slug: 'insan-haklari-politikasi',
    title: 'İnsan Hakları Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Çalışanların, müşterilerin ve iş ortaklarının haklarına saygıyı güvence altına alır.'] },
      { title: 'Uyguladığımız kurallar', items: ['Ayrımcılığa izin verilmez.', 'Çocuk işçi ve zorla çalıştırma kabul edilmez.', 'Çalışma saatlerine ve dinlenme hakkına uyulur.'] },
    ],
  },
  {
    slug: 'rekabet-hukuku-uyum-politikasi',
    title: 'Rekabet Hukuku Uyum Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Adil rekabetin korunması için uyulacak kuralları belirler.'] },
      { title: 'Uyguladığımız kurallar', items: ['Rakiplerle fiyat veya pazar paylaşımı konuşulmaz.', 'Ticari sırlar izinsiz kullanılmaz.', 'Şüpheli durumlarda hukuk ekibine danışılır.'] },
    ],
  },
  {
    slug: 'rusvet-ve-yolsuzlukla-mucadele-politikasi',
    title: 'Rüşvet ve Yolsuzlukla Mücadele Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Rüşvetin her türünü yasaklar ve bildirim yollarını gösterir.'] },
      { title: 'Uyguladığımız kurallar', items: ['Hiçbir ad altında uygunsuz ödeme yapılmaz.', 'Tüm ödemeler belgeyle kaydedilir.', 'Kuralı ihlal eden iş ilişkileri sonlandırılır.'] },
    ],
  },
  {
    slug: 'tedarik-zinciri-uyum-politikasi',
    title: 'Tedarik Zinciri Uyum Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Tedarikçilerden beklenen çalışma, çevre ve kalite koşullarını açıklar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Tedarikçiler iş güvenliği kurallarına uyar.', 'Ürünlerin gerekli belgeleri eksiksiz olur.', 'Uygunsuzluklar için düzeltme süresi verilir.'] },
    ],
  },
  {
    slug: 'uyum-politikasi',
    title: 'Uyum Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Yasalara ve şirket içi kurallara uyumun nasıl izlendiğini anlatır.'] },
      { title: 'Uyguladığımız kurallar', items: ['Riskler düzenli olarak değerlendirilir.', 'Çalışanlara her yıl uyum eğitimi verilir.', 'Bulgular yönetime raporlanır.'] },
    ],
  },
  {
    slug: 'toplumsal-yatirim-politikasi',
    title: 'Toplumsal Yatırım Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Topluma katkı sağlayan projelerin nasıl seçildiğini açıklar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Eğitim ve yaşam alanlarını iyileştiren işlere öncelik verilir.', 'Projelerin sonucu ölçülür ve paylaşılır.', 'Çalışanların gönüllü katılımı desteklenir.'] },
    ],
  },
  {
    slug: 'yaptirimlar-ve-ihracat-kontrolleri-politikasi',
    title: 'Yaptırımlar ve İhracat Kontrolleri Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Yurt dışı işlemlerde uyulması gereken kontrolleri tanımlar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Alıcılar işlemden önce kontrol edilir.', 'Kısıtlı ürünler izinsiz gönderilmez.', 'Kontrol kayıtları saklanır.'] },
    ],
  },
  {
    slug: 'suc-gelirlerinin-aklanmasi-politikasi',
    title: 'Suç Gelirlerinin Aklanması Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Şüpheli para hareketlerinin fark edilmesini ve bildirilmesini amaçlar.'] },
      { title: 'Uyguladığımız kurallar', items: ['İş ortakları tanınmadan işlem yapılmaz.', 'Olağan dışı ödemeler incelenir.', 'Şüpheli işlemler yetkili birime bildirilir.'] },
    ],
  },
  {
    slug: 'ihbar-politikasi',
    title: 'İhbar Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Kural ihlallerinin güvenle bildirilmesini sağlar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Bildirimler isim vermeden yapılabilir.', 'İnceleme gizlilikle yürütülür.', 'Sonuç, mümkünse bildirimi yapan kişiyle paylaşılır.'] },
    ],
  },
  {
    slug: 'misillemenin-engellenmesi-politikasi',
    title: 'Misillemenin Engellenmesi Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['İyi niyetle bildirim yapan kişileri korur.'] },
      { title: 'Uyguladığımız kurallar', items: ['Bildirim yapan kimse cezalandırılmaz.', 'Görev değişikliği gibi dolaylı baskılar da yasaktır.', 'Misilleme yapanlar hakkında işlem başlatılır.'] },
    ],
  },
  {
    slug: 'is-sagligi-guvenlik-politikasi',
    title: 'İş Sağlığı ve Güvenliği Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Mağaza, depo ve ofislerde güvenli çalışma ortamı kurulmasını hedefler.'] },
      { title: 'Uyguladığımız kurallar', items: ['Riskler işe başlamadan değerlendirilir.', 'Koruyucu ekipman eksiksiz sağlanır.', 'Kazalar ve ramak kala olaylar kaydedilir.'] },
    ],
  },
  {
    slug: 'esenlik-politikasi',
    title: 'Esenlik Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Çalışanların beden ve ruh sağlığını desteklemeyi amaçlar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Çalışma ve özel yaşam dengesi gözetilir.', 'Destek hizmetlerine gizlilikle ulaşılır.', 'Ekiplerin geri bildirimi düzenli alınır.'] },
    ],
  },
  {
    slug: 'kisisel-verilerin-islenmesi-politikasi',
    title: 'Kişisel Verilerin Korunması ve İşlenmesi Politikası',
    group: 'politikalarimiz',
    category: 'Politikalar ve İlkeler',
    sections: [
      { title: 'Amaç', paragraphs: ['Kişisel verilerin toplanmasından silinmesine kadar izlenen yolu açıklar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Yalnızca gerekli veri toplanır.', 'Verilere yetkisi olanlar erişir.', 'Süresi dolan veri silinir.'] },
    ],
  },
  {
    slug: 'iso-14001-cevre-yonetim-sistemi',
    title: 'ISO 14001 Çevre Yönetim Sistemi',
    group: 'politikalarimiz',
    category: 'Yönetim Sistemleri ve Sertifikalar',
    sections: [
      { title: 'Amaç', paragraphs: ['Çevreye etkinin ölçülüp azaltılmasına yönelik standardı tanıtır.'] },
      { title: 'Uyguladığımız kurallar', items: ['Enerji, su ve atık miktarı izlenir.', 'Her yıl iyileştirme hedefi belirlenir.', 'Bu sayfa bilgi amaçlıdır, bir belge yerine geçmez.'] },
    ],
  },
  {
    slug: 'iso-27001-bilgi-guvenligi-yonetim-sistemi',
    title: 'ISO 27001 Bilgi Güvenliği Yönetim Sistemi',
    group: 'politikalarimiz',
    category: 'Yönetim Sistemleri ve Sertifikalar',
    sections: [
      { title: 'Amaç', paragraphs: ['Bilginin gizli, doğru ve erişilebilir kalmasına yönelik standardı tanıtır.'] },
      { title: 'Uyguladığımız kurallar', items: ['Bilgi güvenliği riskleri düzenli incelenir.', 'Erişim yetkileri göreve göre verilir.', 'Bu sayfa bilgi amaçlıdır, bir belge yerine geçmez.'] },
    ],
  },
  {
    slug: 'cerez-aydinlatma-metni',
    title: 'Çerez (Cookie) Aydınlatma Metni',
    group: 'politikalarimiz',
    category: 'Bilgilendirme ve Başvuru Dokümanları',
    sections: [
      { title: 'Amaç', paragraphs: ['Sitede kullanılan çerezleri ve seçeneklerinizi açıklar.'] },
      { title: 'Uyguladığımız kurallar', items: ['Zorunlu çerezler giriş ve sepet için gereklidir.', 'Diğer çerezler izniniz olmadan kullanılmaz.', 'Seçiminizi Çerez Tercihleri sayfasından değiştirebilirsiniz.'] },
    ],
  },
  {
    slug: 'kvk-basvuru-formu',
    title: 'KVK Başvuru Formu',
    group: 'politikalarimiz',
    category: 'Bilgilendirme ve Başvuru Dokümanları',
    sections: [
      { title: 'Amaç', paragraphs: ['Kişisel verilerinizle ilgili başvuruda bulunması gereken bilgileri listeler.'] },
      { title: 'Uyguladığımız kurallar', items: ['Adınız, soyadınız ve iletişim bilginiz', 'Talebinizin konusu', 'Varsa ilgili sipariş numarası'] },
    ],
  },
  {
    slug: 'dunden-bugune',
    title: 'Dünden Bugüne',
    group: 'hakkimizda',
    icon: 'map',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Ev ve yapı ürünlerini tek çatı altında toplama fikriyle başlayan yolculuk, bugün mağaza ve internet alışverişini bir araya getiriyor.', 'Ürün çeşidi arttıkça hizmetler de genişledi: montaj, kesim, boya karıştırma ve mağazadan teslim.'] },
    ],
  },
  {
    slug: 'vizyon-misyon-deger',
    title: 'Vizyon, Misyon, Değer',
    group: 'hakkimizda',
    icon: 'check',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Herkesin evini kolayca güzelleştirebilmesini istiyoruz.'], items: ['Müşteriyi dinlemek', 'Açık ve dürüst olmak', 'Sürekli öğrenmek', 'Birlikte çalışmak'] },
    ],
  },
  {
    slug: 'ortaklarimiz',
    title: 'Ortaklarımız',
    group: 'hakkimizda',
    icon: 'user',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Yurt içinden ve yurt dışından iş ortaklarıyla çalışıyoruz. Bu proje eğitim amaçlı olduğu için gerçek ortaklık bilgisi yayımlanmaz.'] },
    ],
  },
  {
    slug: 'yonetim',
    title: 'Yönetim',
    group: 'hakkimizda',
    icon: 'user',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Mağazacılık, tedarik, dijital, insan kaynakları ve finans ekipleri birlikte çalışır. Gerçek kişi adlarına yer verilmemiştir.'] },
    ],
  },
  {
    slug: 'odullerimiz',
    title: 'Ödüllerimiz',
    group: 'hakkimizda',
    icon: 'shield',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Müşteri memnuniyeti ve mağaza deneyimi alanındaki başarılar bu sayfada paylaşılır. Örnek sitede yayımlanmış bir ödül yoktur.'] },
    ],
  },
  {
    slug: 'atolye',
    title: 'Atölye',
    group: 'hakkimizda',
    icon: 'tools',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Ahşap, boya ve ev tamiri konularında uygulamalı atölyeler düzenleriz.'], items: ['Kendi rafını yap', 'Duvar boyamaya giriş', 'Çocuklarla kuş evi'] },
    ],
  },
  {
    slug: 'kose-taslari',
    title: 'Köşe Taşları',
    group: 'hakkimizda',
    icon: 'home',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Mağazadan internete, internetten mobil uygulamaya uzanan başlıca adımlar bu sayfada özetlenir.'], items: ['İlk mağazalar', 'İnternetten satışın başlaması', 'Mahalle mağazaları', 'Mağazadan ücretsiz teslim'] },
    ],
  },
  {
    slug: 'yonetim-kurulu',
    title: 'Yönetim Kurulu',
    group: 'hakkimizda',
    icon: 'user',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Kurul; strateji, denetim ve sürdürülebilirlik konularında karar alır. Gerçek kişi adlarına yer verilmemiştir.'] },
    ],
  },
  {
    slug: 'ik-amacimiz',
    title: 'İK Olarak Amacımız',
    group: 'kariyer',
    icon: 'banner-b9',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Doğru kişiyi doğru işle buluşturmak ve herkesin kendini geliştirebileceği bir ortam kurmak istiyoruz.'] },
    ],
  },
  {
    slug: 'ik-uygulamalari',
    title: 'İK Uygulamaları',
    group: 'kariyer',
    icon: 'banner-b3',
    sections: [
      { title: 'Genel bakış', paragraphs: ['İşe alımdan emekliliğe kadar aynı ölçütler herkese uygulanır.'], items: ['Açık ölçütlerle işe alım', 'İlk hafta uyum programı', 'Yılda iki kez geri bildirim görüşmesi'] },
    ],
  },
  {
    slug: 'diger-olanaklar',
    title: 'Diğer Olanaklar',
    group: 'kariyer',
    icon: 'banner-b6',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Çalışanlarımıza ücret dışında da destek sağlarız.'], items: ['Çalışan indirimi', 'Yemek ve ulaşım desteği', 'Eğitim bütçesi'] },
    ],
  },
  {
    slug: 'is-ilanlari',
    title: 'İş İlanları',
    group: 'kariyer',
    icon: 'banner-b10',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Aşağıdaki ilanlar örnektir, başvuru alınmaz.'], items: ['Satış Danışmanı, İstanbul (tam zamanlı)', 'Depo Görevlisi, Ankara (tam zamanlı)', 'Boya Reyonu Uzmanı, İzmir (tam zamanlı)', 'Hafta Sonu Kasa Görevlisi, Bursa (yarı zamanlı)'] },
    ],
  },
  {
    slug: 'basinda-cikan-haberler',
    title: 'Basında Çıkan Haberler',
    group: 'medya-merkezi',
    icon: 'map',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Örnek duyurular:'], items: ['15 Aralık 2026: Kış hazırlığı ürünleri vitrinde', '1 Aralık 2026: Yılbaşı seçkisi satışa çıktı', '10 Kasım 2026: Mağazadan ücretsiz teslim başladı'] },
    ],
  },
  {
    slug: 'kurumsal-kimlik',
    title: 'Kurumsal Kimlik',
    group: 'medya-merkezi',
    icon: 'card',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Marka renkleri, yazı tipi ve logo kullanımına ilişkin temel kurallar.'], items: ['Ana renk turuncudur.', 'Logonun çevresinde boşluk bırakılır.', 'Logo eğilmez, rengi değiştirilmez.'] },
    ],
  },
  {
    slug: 'videolar',
    title: 'Videolar',
    group: 'medya-merkezi',
    icon: 'store',
    sections: [
      { title: 'Genel bakış', paragraphs: ['Tanıtım ve uygulama videoları bu sayfada listelenir. Örnek sitede video bulunmaz.'] },
    ],
  },
]

export const pagesOf = (group: CorporatePage['group']): CorporatePage[] => corporatePages.filter((page) => page.group === group)

const toLinks = (group: CorporatePage['group']): NavLink[] => pagesOf(group).map(({ slug, title }) => ({ label: title, to: `/kurumsal/${slug}` }))

/** Kurumsal bölümünün yan menüsü; alt başlıklar yalnızca o bölümdeyken açılır */
export const corporateMenu: (NavLink & { children?: NavLink[] })[] = [
  { label: 'Hakkımızda', to: '/kurumsal/hakkimizda', children: toLinks('hakkimizda') },
  { label: 'Kariyer', to: '/kurumsal/kariyer', children: toLinks('kariyer') },
  { label: 'Medya Merkezi', to: '/kurumsal/medya-merkezi', children: toLinks('medya-merkezi') },
  { label: 'Tedarikçi İlişkileri', to: '/kurumsal/tedarikci-iliskileri' },
  { label: 'Kampanyalar', to: '/kampanyalar' },
  { label: "Koçtaş'ta Neler Var ?", to: '/kurumsal/neler-var' },
  { label: 'İletişim', to: '/kurumsal/iletisim' },
  {
    label: 'Politikalar',
    to: '/kurumsal/politikalarimiz',
    children: [
      { label: 'Etik İlkeler', to: '/kurumsal/etik-ilkeler' },
      ...toLinks('politikalarimiz'),
      { label: 'Müşteri Aydınlatma Metni', to: '/kurumsal/aydinlatma-metni' },
      { label: 'Kişisel Verilerin Korunması', to: '/kurumsal/kisisel-verilerin-korunmasi' },
      { label: 'Gizlilik Politikası', to: '/kurumsal/gizlilik-politikasi' },
      { label: 'İade & İptal Politikası', to: '/kurumsal/iade-kosullari' },
      { label: 'Kullanım Koşulları', to: '/kurumsal/kullanim-kosullari' },
      { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
    ],
  },
]
