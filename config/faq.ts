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
    title: 'Teslimat',
    items: [
      { question: 'Kargo ücreti ne kadar?', answer: 'Sepetteki kargo ürünlerinin hepsinde "Kargo Bedava" yazıyorsa standart kargo ücretsizdir. Diğer durumlarda ücret sipariş özetinde görünür.' },
      { question: 'Mağazadan teslim alabilir miyim?', answer: 'Evet. Ürün sayfasında veya sepette "Mağazadan Ücretsiz Teslim" seçeneğini işaretleyin. Bu ürünler için kargo ücreti alınmaz.' },
      { question: 'Siparişimi nasıl takip ederim?', answer: 'Hesabım > Siparişlerim sayfasında siparişinizin durumunu görebilirsiniz.' },
    ],
  },
  {
    title: 'Üyelik',
    items: [
      { question: 'Şifremi unuttum, ne yapmalıyım?', answer: 'Giriş sayfasındaki "Şifremi unuttum" bağlantısına basın ve e-posta adresinizi yazın. Size bir yenileme bağlantısı gönderilir.' },
      { question: 'Bilgilerimi nasıl değiştiririm?', answer: 'Ad ve telefonunuzu Hesabım > Üyelik Bilgilerim, şifrenizi Hesabım > Şifre İşlemlerim sayfasından güncelleyebilirsiniz.' },
      { question: 'Ürünü nasıl değerlendiririm?', answer: 'Satın aldığınız ürünler Hesabım > Ürün Değerlendirmelerim sayfasında listelenir. Puan verip yorum yazabilirsiniz.' },
    ],
  },
]
