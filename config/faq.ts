import type { FaqGroup } from '~/types/content'

export const faqGroups: FaqGroup[] = [
  {
    title: 'Sipariş ve Ödeme',
    items: [
      { question: 'Üye olmadan alışveriş yapabilir miyim?', answer: 'Ürünleri gezip sepetinize ekleyebilirsiniz. Ödeme adımına geçmek için giriş yapmanız veya üye olmanız gerekir; sepetiniz hesabınıza aktarılır.' },
      { question: 'Promosyon kodunu nerede kullanırım?', answer: 'Sepet sayfasındaki sipariş özetinde "Promosyon Kodu Giriniz" düğmesine basıp kodu yazın. İndirim tutarı hemen toplama yansır.' },
      { question: 'Taksit yapabilir miyim?', answer: 'Ödeme adımında 3, 6 veya 9 taksit seçebilirsiniz. Aylık tutar ve toplam, seçimden önce gösterilir.' },
      { question: 'Siparişimi iptal edebilir miyim?', answer: 'Siparişiniz hazırlanıyorsa Hesabım > Siparişlerim > Sipariş Detayı ekranından iptal edebilirsiniz.' },
    ],
  },
  {
    title: 'Kargo & Teslimat',
    items: [
      { question: 'Kargo ücreti ne kadar?', answer: 'Sepetteki kargo ürünlerinin hepsinde "Kargo Bedava" yazıyorsa standart kargo ücretsizdir. Diğer durumlarda ücret sipariş özetinde görünür.' },
      { question: 'Mağazadan teslim alabilir miyim?', answer: 'Evet. Ürün sayfasında veya sepette "Mağazadan Ücretsiz Teslim" seçeneğini işaretleyin. Bu ürünler için kargo ücreti alınmaz.' },
      { question: 'Siparişimi nasıl takip ederim?', answer: 'Hesabım > Siparişlerim sayfasında siparişinizin durumunu görebilirsiniz.' },
    ],
  },
  {
    title: 'Üyelik İşlemleri',
    items: [
      { question: 'Şifremi unuttum, ne yapmalıyım?', answer: 'Giriş sayfasındaki "Şifremi unuttum" bağlantısına basın ve e-posta adresinizi yazın. Size bir yenileme bağlantısı gönderilir.' },
      { question: 'Bilgilerimi nasıl değiştiririm?', answer: 'Ad ve telefonunuzu Hesabım > Üyelik Bilgilerim, şifrenizi Hesabım > Şifre İşlemlerim sayfasından güncelleyebilirsiniz.' },
      { question: 'Ürünü nasıl değerlendiririm?', answer: 'Satın aldığınız ürünler Hesabım > Ürün Değerlendirmelerim sayfasında listelenir. Puan verip yorum yazabilirsiniz.' },
    ],
  },
  {
    title: 'Kolay İade',
    items: [
      { question: 'İade süresi ne kadar?', answer: 'Uygun ürünleri teslim aldıktan sonra 14 gün içinde iade edebilirsiniz.' },
      { question: 'Hangi ürünler iade edilemez?', answer: 'Ölçüye göre kesilen ve size özel hazırlanan ürünler iade edilemez. Ayrıntılar İade ve Değişim Koşulları sayfasındadır.' },
    ],
  },
  {
    title: 'Montaj Hizmetleri',
    items: [
      { question: 'Montaj hizmetini nasıl alırım?', answer: 'Hizmetlerimiz sayfasından kapsamı inceleyip Bize Ulaşın formuyla talep oluşturabilirsiniz.' },
    ],
  },
  {
    title: 'Fatura ve Garanti Belgesi',
    items: [
      { question: 'Faturamı nereden görürüm?', answer: 'Fatura Sorgulama sayfasına sipariş numaranızı ve teslimat telefonunuzu yazın.' },
    ],
  },
  {
    title: 'B2B, Toptan ve Export',
    items: [
      { question: 'Şirket adına nasıl alışveriş yaparım?', answer: 'B2B Satış veya Toptan Satış sayfasındaki formu doldurun. Yurt dışı alımlar için Koçtaş Export sayfasını kullanın.' },
    ],
  },
]
