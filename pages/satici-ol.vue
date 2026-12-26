<script setup lang="ts">
import type { FaqItem } from '~/types/content'

const title = 'Koçtaş\'ta Satıcı Ol'
const description = 'Ürünlerinizi ev ve yapı ürünleri arayan müşterilerle buluşturun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'satici-ol', icon: '🛋️', background: 'var(--color-primary-soft)' }
const features = [
  { art: 'visitors', title: 'Rakamlarla Koçtaş', text: 'Ayda ortalama 15 milyon ziyaretçi' },
  { art: 'commission', title: 'Avantajlı Komisyon', text: 'Uygun komisyon oranlarıyla satışlarınızı büyütün.' },
  { art: 'shipping', title: 'Avantajlı Kargo Seçeneği', text: 'Koçtaş\'ın anlaşmalı kargo fiyatlarından siz de faydalanın.' },
  { art: 'customers', title: 'Ev Geliştirme Odaklı Müşteri', text: 'Evi için alışveriş yapan müşterilerin karşısına çıkın.' },
  { art: 'logo', title: '25 Yılı Aşkın Deneyim', text: 'Yaşam alanlarını güzelleştirme deneyimimizi dijitalde sürdürüyoruz.' },
  { art: 'stores', title: 'Mağazalarımızın Gücü', text: 'Ürünleriniz 315 mağazamızdaki dijital ekranlarda da görünsün.' },
] as const
const steps = [
  { title: 'Hemen Başvur!', paragraphs: ['Başvur düğmesine tıkla, çalışma talebini gönder.', 'Ekibimiz değerlendirip seninle iletişime geçsin. Durumunu bu sayfadan takip edebilirsin.'] },
  { title: 'Satış Ortağımız Ol!', paragraphs: ['Hedefimiz tüm yaşam alanlarını daha güzel hale getirmek.', 'Mağazanı aç, ürün gruplarımızda satış yap ve bu hedefe ortak ol.'] },
  { title: 'Ürünlerini Listele ve Satışa Başla!', paragraphs: ['Mağazan açılınca kataloğunu yükle ve satışa geç.', 'Ürün çeşidini artır, müşteri memnuniyetini hep ön planda tut.'] },
]
const questions: FaqItem[] = [
  { question: 'Satıcı Olmak için Neler Gerekiyor?', answer: 'Vergi kaydı olan bir işletme, iletişim bilgileri ve satacağınız ürünlerin belgeleri gerekir.' },
  { question: 'Hangi Kargo ve Lojistik Firmaları ile Çalışıyorsunuz?', answer: 'Anlaşmalı kargo firmalarının güncel listesi başvurunuz onaylandığında sizinle paylaşılır.' },
  { question: 'Hangi Ürünlerin Satışını Yapabilirim?', answer: 'Mobilya, dekorasyon, bahçe, banyo ve yapı market ürünlerini satabilirsiniz.' },
  { question: 'Hangi Entegratörler ile Çalışıyorsunuz?', answer: 'Ürünlerinizi dosya ile veya kullandığınız entegrasyon firması üzerinden aktarabilirsiniz.' },
  { question: 'Komisyon Oranlarınız Nelerdir, Nasıl Hesaplanıyor?', answer: 'Oran ürünün kategorisine göre değişir ve satış tutarı üzerinden hesaplanır.' },
  { question: 'Ürünlerimi Kendi Anlaşmalı Kargom ya da Araçlarım ile Gönderebilir miyim?', answer: 'Evet, gönderi bilgilerini satıcı panelinden girerek kendi kargonuzu kullanabilirsiniz.' },
  { question: 'Başvurumu Nasıl Takip Edebilirim?', answer: 'Sayfanın üstündeki "Başvuru Sorgula" düğmesine başvuru numaranızı yazın.' },
  { question: 'Mağazada da Satış Yapmak İstiyorum. Ne Yapmalıyım?', answer: 'Tedarikçi başvuru formunu doldurarak mağaza satışı için talep oluşturabilirsiniz.' },
  { question: 'Satış Yönetimini Nasıl Yapacağım?', answer: 'Ürün, stok, fiyat ve siparişlerinizi satıcı panelinden yönetirsiniz.' },
  { question: 'İnternet sitenizdeki ürünleri mağazalarınızda teşhir edebiliyor muyum?', answer: 'Uygun ürünler mağazalardaki dijital ekranlarda gösterilebilir.' },
]

const isApplying = ref(false)
const isChecking = ref(false)
const reference = ref('')
const result = ref('')

/** Başvurular saklanmaz; tarih, numaranın içindeki zamandan okunur */
function check() {
  const time = Number(/^BV(\d{13})$/.exec(reference.value.trim().toUpperCase())?.[1])
  result.value = time && time <= Date.now()
    ? `Başvurunuz ${formatDate(new Date(time).toISOString())} tarihinde alındı. Bu site örnek olduğu için değerlendirme yapılmaz.`
    : 'Bu numaraya ait bir başvuru yok. Numara BV ile başlar ve 13 rakam içerir.'
}
</script>

<template>
  <div>
    <div class="hero">
      <BaseImage :image="image" alt="" priority />
      <div class="hero__shade">
        <div class="container">
          <h1>Ev geliştirmenin lider platformunda satışa başlayın!</h1>
          <p>Milyonlarca müşteriye <b>koctas.com.tr</b> ile ulaşın, işinizi büyütün!</p>
          <button type="button" @click="isApplying = true">Başvur</button>
          <button class="outlined" type="button" @click="isChecking = true">Başvuru Sorgula</button>
        </div>
      </div>
    </div>
    <section class="why">
      <div class="container">
        <h2>Koçtaş satıcı platformunda sizi neler bekliyor?</h2>
        <ul>
          <li v-for="feature in features" :key="feature.title">
            <span v-if="feature.art === 'logo'" class="brand" aria-hidden="true"><svg viewBox="0 0 26 32"><path d="m13 0 13 12v20H0V12z" /></svg>koçtaş</span>
            <SellerIllustration v-else :name="feature.art" />
            <b>{{ feature.title }}</b><p>{{ feature.text }}</p>
          </li>
        </ul>
      </div>
    </section>
    <div class="container rest">
      <h2>3 adımda Koçtaş’ta satışa başlayın!</h2>
      <ol>
        <li v-for="(step, index) in steps" :key="step.title"><span>{{ index + 1 }}</span><b>{{ step.title }}</b><p v-for="text in step.paragraphs" :key="text">{{ text }}</p></li>
      </ol>
      <div class="band">
        <p><b>Ev geliştirmenin lider platformunda satışa başlayın!</b>Milyonlarca müşteriye koctas.com.tr ile ulaşın!</p>
        <button type="button" @click="isApplying = true">Satıcı Ol</button>
        <NuxtLink class="outlined" to="/giris">Giriş Yap</NuxtLink>
      </div>
      <h2>Sıkça Sorulan Sorular - Pazaryeri</h2>
      <div class="faq">
        <details v-for="item in questions" :key="item.question">
          <summary>{{ item.question }} <BaseIcon name="plus" :size="16" /></summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>
    <AboutText />
    <AppModal v-model="isApplying" title="Satıcı başvurusu"><ApplicationForm type="seller" title="Bilgileriniz" /></AppModal>
    <AppModal v-model="isChecking" title="Başvuru Sorgula">
      <form class="check" @submit.prevent="check">
        <FormField v-model="reference" label="Başvuru numarası" placeholder="BV..." maxlength="15" />
        <BaseButton type="submit">Sorgula</BaseButton>
        <p v-if="result" role="status">{{ result }}</p>
      </form>
    </AppModal>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  height: 540px;
  color: #fff;
}

.hero__shade {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  background: linear-gradient(90deg, rgb(0 0 0 / 65%), transparent 65%);
}

h1 {
  max-width: 380px;
  font-size: 36px;
  line-height: 1.25;
}

.hero p {
  max-width: 380px;
  margin-block: 20px;
  font-size: 16px;
}

.hero button,
.band button,
.outlined {
  display: inline-block;
  margin-right: 14px;
  padding: 13px 30px;
  border: 2px solid #fff;
  border-radius: 26px;
  background: #fff;
  color: var(--color-primary);
  font-weight: 700;
}

.hero .outlined,
.band .outlined {
  background: none;
  color: #fff;
}

h2 {
  margin-bottom: 36px;
  font-size: 22px;
}

.why {
  padding-block: 52px;
  background: #f7f1ee;
}

.why ul,
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 80px;
  color: #ec6a1f;
  font: 40px Impact, 'Arial Narrow', Roboto, sans-serif;
}

.brand svg {
  width: 27px;
  height: 32px;
  fill: currentcolor;
}

li b {
  display: block;
  margin-block: 10px 8px;
}

li p + p {
  margin-top: 16px;
}

.rest {
  padding-block: 52px 64px;
}

ol span {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #f1f1f1;
  font-size: 24px;
  font-weight: 700;
}

.band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-block: 56px;
  padding: 28px 50px;
  border-radius: 3px;
  background: #ec6f32;
  color: #fff;
}

.band p {
  flex: 1 1 280px;
}

.band b {
  display: block;
  font-size: 17px;
}

.faq {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  align-items: start;
  gap: 14px 20px;
}

details {
  border: 1px solid var(--color-border);
}

summary {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 20px;
  font-weight: 700;
  cursor: pointer;
}

details p {
  padding: 0 20px 20px;
}

.check {
  display: grid;
  gap: 14px;
}

@media (max-width: 767px) {
  .hero {
    height: 420px;
  }

  h1 {
    font-size: 28px;
  }

  .band {
    padding: 24px 20px;
  }
}
</style>
