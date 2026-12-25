<script setup lang="ts">
import type { FaqItem, Feature } from '~/types/content'

const title = 'Koçtaş\'ta Satıcı Ol'
const description = 'Ürünlerinizi ev ve yapı ürünleri arayan müşterilerle buluşturun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'vitrin-p1', icon: '🛋️', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'user', title: 'İlgili müşteri', text: 'Ürünleriniz, evini yenilemek isteyen ziyaretçilere gösterilir.' },
  { icon: 'card', title: 'Açık komisyon', text: 'Kategorinize göre oranı satışa başlamadan görürsünüz.' },
  { icon: 'truck', title: 'Kargo desteği', text: 'Anlaşmalı kargo ile gönderi hazırlamak kolaylaşır.' },
  { icon: 'store', title: 'Kendi vitrininiz', text: 'Tüm ürünleriniz mağaza adınızla listelenir.' },
  { icon: 'headset', title: 'Yanınızda bir ekip', text: 'Ürün yüklemede ve sipariş yönetiminde yardım alırsınız.' },
  { icon: 'map', title: 'Mağazalarda görünürlük', text: 'Ürünleriniz mağazalardaki ekranlarda da yer alabilir.' },
]
const steps = [
  { title: 'Başvurun', text: 'Formu doldurun, ekibimiz bilgilerinizi incelesin.' },
  { title: 'Mağazanızı açın', text: 'Belgelerinizi iletin, satıcı hesabınız hazırlansın.' },
  { title: 'Satışa başlayın', text: 'Ürünlerinizi yükleyin, gelen siparişleri gönderin.' },
]
const questions: FaqItem[] = [
  { question: 'Satıcı olmak için ne gerekiyor?', answer: 'Vergi kaydı olan bir işletme, iletişim bilgileri ve satacağınız ürünlerin gerekli belgeleri.' },
  { question: 'Hangi kargo ile gönderirim?', answer: 'Anlaşmalı kargoyu kullanabilir veya kendi kargonuzla gönderebilirsiniz.' },
  { question: 'Hangi ürünleri satabilirim?', answer: 'Mobilya, dekorasyon, bahçe, banyo ve yapı market ürünlerini satabilirsiniz.' },
  { question: 'Ürünleri topluca yükleyebilir miyim?', answer: 'Evet, ürün listenizi dosya ile veya entegrasyon üzerinden aktarabilirsiniz.' },
  { question: 'Komisyon nasıl hesaplanır?', answer: 'Oran ürünün kategorisine göre değişir ve satış tutarı üzerinden hesaplanır.' },
  { question: 'Ödememi ne zaman alırım?', answer: 'Teslim edilen siparişlerin ödemesi belirli günlerde hesabınıza aktarılır.' },
  { question: 'Başvurumu nasıl takip ederim?', answer: 'Sayfanın üstündeki "Başvuru Sorgula" düğmesine başvuru numaranızı yazın.' },
  { question: 'İade gelirse ne olur?', answer: 'İade süreci satıcı panelinden izlenir; ürün size ulaştıktan sonra tutar müşteriye ödenir.' },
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
          <h1>Ev ürünlerinde<br>güçlü bir vitrinde<br>satışa başlayın!</h1>
          <p>{{ description }}</p>
          <button type="button" @click="isApplying = true">Başvur</button>
          <button class="outlined" type="button" @click="isChecking = true">Başvuru Sorgula</button>
        </div>
      </div>
    </div>
    <section class="why">
      <div class="container">
        <h2>Satıcı platformunda sizi neler bekliyor?</h2>
        <ul>
          <li v-for="feature in features" :key="feature.title"><BaseIcon :name="feature.icon" :size="64" /><b>{{ feature.title }}</b><p>{{ feature.text }}</p></li>
        </ul>
      </div>
    </section>
    <div class="container rest">
      <h2>3 adımda satışa başlayın!</h2>
      <ol>
        <li v-for="(step, index) in steps" :key="step.title"><span>{{ index + 1 }}</span><b>{{ step.title }}</b><p>{{ step.text }}</p></li>
      </ol>
      <div class="band">
        <p><b>Mağazanızı bugün açın!</b>Binlerce ev sahibi ürünlerinizi görsün.</p>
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
  font-size: 40px;
  line-height: 1.2;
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
  border: 1px solid #fff;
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
  gap: 36px 48px;
}

.why svg {
  color: var(--color-primary);
}

li b {
  display: block;
  margin-block: 14px 8px;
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
  background: var(--color-primary);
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
