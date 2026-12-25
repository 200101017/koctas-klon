import type { AssistantTopic } from '~/types/content'

/** Kundu'nun konuları. Yanıtlar önceden yazılmış genel bilgilerdir */
export const kunduTopics: AssistantTopic[] = [
  {
    title: 'Evimin Stili',
    icon: 'wand',
    color: '#e8501f',
    background: '#fdeee9',
    text: 'Evinizin havasını değiştirecek dekorasyon fikirleri ve tarz önerileri...',
    greeting: 'Evinizin stilini birlikte bulalım! Hangi odayı yenilemek istiyorsunuz?',
    items: [
      { question: 'Küçük salonu nasıl geniş gösteririm?', answer: 'Açık renk duvar, ayaklı ve alçak mobilya, pencerenin karşısına da büyük bir ayna kullanın. Perdeyi tavana yakın asmak odayı daha yüksek gösterir.' },
      { question: 'Salon için hangi halı boyutunu seçmeliyim?', answer: 'Koltukların en azından ön ayakları halının üstüne gelmeli. Ortalama bir salonda 160x230 cm, geniş salonda 200x290 cm iyi durur.' },
      { question: 'Yatak odasında hangi renkler dinlendirir?', answer: 'Krem, bej, açık gri ve adaçayı yeşili gibi yumuşak tonlar dinlendiricidir. Koyu rengi tek duvarda veya tekstilde kullanabilirsiniz.' },
    ],
  },
  {
    title: 'Tadilat Planlayıcı',
    icon: 'compass',
    color: '#5b35e0',
    background: '#efebfd',
    text: 'Yenileme projeleriniz için teknik rehberlik ve malzeme hesaplama...',
    greeting: 'Tadilatı adım adım planlayalım. Ne yapmak istiyorsunuz?',
    items: [
      { question: 'Bir oda için kaç litre boya gerekir?', answer: 'Duvarların çevresini tavan yüksekliğiyle çarpın, kapı ve pencereleri çıkarın. 1 litre boya tek katta yaklaşık 10 m² kapatır; iki kat için sonucu ikiyle çarpıp 10’a bölün.' },
      { question: 'Banyo tadilatında sıra nasıl olmalı?', answer: 'Önce söküm, sonra su ve elektrik tesisatı, su yalıtımı, seramik, derz, en son vitrifiye ve dolap montajı yapılır. Tesisat ve elektrik için yetkili bir ustayla çalışın.' },
      { question: 'Seramik alırken ne kadar fire eklemeliyim?', answer: 'Düz döşemede alanın %10’u, çapraz döşemede %15’i kadar fazla alın. Birkaç parçayı ileride kırılabilecekler için saklayın.' },
    ],
  },
  {
    title: 'Hızlı Tamir',
    icon: 'tools',
    color: '#f59e0b',
    background: '#fef5e3',
    text: 'Evdeki teknik arızalar ve küçük onarımlar için anında çözüm...',
    greeting: 'Sorunu anlatın, birlikte çözelim. Elektrik ve gaz arızalarında önce kaynağı kapatıp yetkili birini arayın.',
    items: [
      { question: 'Damlatan musluğu nasıl onarırım?', answer: 'Önce ara musluğu kapatın. Kolu söküp içindeki conta veya kartuşu çıkarın, aynı ölçüde yenisini takın ve suyu yavaşça açıp kontrol edin.' },
      { question: 'Duvardaki vida deliğini nasıl kapatırım?', answer: 'Deliği tozdan temizleyin, spatulayla duvar macunu sürün. Kuruyunca ince zımparayla düzeltip üstünü boyayın.' },
      { question: 'Tıkanan lavaboyu nasıl açarım?', answer: 'Önce pompa deneyin. Açılmazsa altına kova koyup sifonu sökün ve temizleyin. Farklı kimyasal açıcıları asla karıştırmayın.' },
    ],
  },
  {
    title: 'Bitki Rehberim',
    icon: 'leaf',
    color: '#16945a',
    background: '#e6f5ed',
    text: 'Yeşil dostunuzun sağlığı ve bakımı için akıllı yol arkadaşı...',
    greeting: 'Bitkinizi anlatın! Sulama, ışık veya saksı değişimi hakkında sorabilirsiniz.',
    items: [
      { question: 'Salon bitkisini ne sıklıkta sulamalıyım?', answer: 'Takvime göre değil toprağa göre sulayın: üstteki 2-3 cm kuruduysa su verin. Saksı altlığında su bırakmayın.' },
      { question: 'Yapraklar neden sararıyor?', answer: 'En sık neden fazla sudur. Toprak ıslaksa sulamaya ara verin. Toprak kuruysa ve ışık azsa bitkiyi aydınlık ama doğrudan güneş almayan bir yere taşıyın.' },
      { question: 'Saksıyı ne zaman değiştirmeliyim?', answer: 'Kökler alttan çıkıyorsa ilkbaharda bir boy büyük, altı delikli bir saksıya geçirin. Değişimden sonra birkaç gün doğrudan güneşe koymayın.' },
    ],
  },
]
