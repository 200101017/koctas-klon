<script setup lang="ts">
import type { FaqItem } from '~/types/content'

const title = 'Hizmetlerimiz'
const description = 'Mobilya, mutfak, banyo ve diğer montaj hizmetleri.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const photo = (name: string) => ({ name, icon: '🛠️', background: 'var(--color-primary-soft)' })
const groups = [
  { title: 'Mobilya', image: 'vitrin-p5', tags: ['Gardırop', 'Kitaplık', 'Ayakkabılık', 'TV Ünitesi', 'Yatak Odası', 'Çalışma Masası', 'Bahçe Mobilyası'] },
  { title: 'Mutfak ve Banyo', image: 'vitrin-p18', tags: ['Lavabo', 'Klozet', 'Batarya', 'Duş Sistemi', 'Banyo Dolabı', 'Tezgah', 'Duşakabin'] },
  { title: 'Diğer Montaj Hizmetleri', image: 'banner-b6', tags: ['Parke', 'Avize', 'Kapı', 'Kombi', 'Seramik', 'Perde ve Korniş', 'Ölçüye Göre Kesim', 'Boya Karıştırma'] },
]
const questions: FaqItem[] = [
  { question: 'Montaj ücretli mi?', answer: 'Evet. Ücret ürün türüne göre değişir ve hizmeti seçerken gösterilir.' },
  { question: 'Montajı nasıl isterim?', answer: 'Siparişinizi verdikten sonra Bize Ulaşın sayfasından veya mağazadan talep oluşturabilirsiniz.' },
  { question: 'Randevu nasıl belirleniyor?', answer: 'Ürün elinize ulaştıktan sonra ekip sizi arar ve uygun günü birlikte seçersiniz.' },
  { question: 'Eski ürünümü söküyor musunuz?', answer: 'Söküm ayrı bir hizmettir. İhtiyacınız varsa randevu sırasında belirtin.' },
  { question: 'Hizmet her yerde var mı?', answer: 'Hizmet verilen iller ürüne göre değişir. En yakın mağazadan bilgi alabilirsiniz.' },
]
const rules = ['Yapılan işçilik iki yıl garanti kapsamındadır (örnek koşul).', 'Garanti yalnızca ekibimizin yaptığı montajlar için geçerlidir.', 'Randevuyu bir gün öncesine kadar değiştirebilirsiniz.', 'Montaj yapılacak alanın boş ve hazır olması gerekir.']
</script>

<template>
  <div class="container services">
    <h1>Montaj Hizmeti</h1>
    <ul class="groups">
      <li v-for="group in groups" :key="group.title">
        <BaseImage :image="photo(group.image)" :alt="group.title" priority />
        <div><h2>{{ group.title }}</h2><span v-for="tag in group.tags" :key="tag">{{ tag }}</span></div>
      </li>
    </ul>
    <h2>Sıkça Sorulan Sorular</h2>
    <dl>
      <div v-for="item in questions" :key="item.question">
        <span class="face"><BaseIcon name="user-fill" :size="40" /></span>
        <dt>{{ item.question }}</dt>
        <dd>{{ item.answer }}</dd>
        <span class="face face--answer"><BaseIcon name="tools" :size="34" /></span>
      </div>
    </dl>
    <h2>Garanti ve Diğer Hususlar</h2>
    <div class="guarantee">
      <span><BaseImage :image="photo('banner-b7')" alt="Yenilenmiş salon" /></span>
      <ul><li v-for="rule in rules" :key="rule">{{ rule }}</li></ul>
    </div>
  </div>
</template>

<style scoped>
.services {
  padding-block: 28px 64px;
}

h1,
.services > h2 {
  margin-bottom: 28px;
  font-size: 30px;
  text-align: center;
}

.groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.groups li {
  position: relative;
  height: 500px;
  overflow: hidden;
  border-radius: 16px;
}

.groups div {
  position: absolute;
  inset: 0;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-end;
  gap: 8px;
  padding: 20px;
  background: linear-gradient(transparent 35%, rgb(0 0 0 / 75%));
  color: #fff;
}

.groups h2 {
  flex-basis: 100%;
  font-size: 28px;
}

.groups div span {
  padding: 5px 14px;
  border: 1px solid rgb(255 255 255 / 60%);
  border-radius: 16px;
  background: rgb(255 255 255 / 20%);
  font-size: 13px;
}

/* Soru solda, yanıt sağda konuşma balonu olarak görünür */
dl {
  display: grid;
  gap: 28px;
  max-width: 800px;
  margin: 0 auto 56px;
}

dl > div {
  display: grid;
  grid-template-columns: 90px 1fr 90px;
  gap: 14px 24px;
}

.face {
  display: grid;
  grid-area: 1 / 1 / span 2;
  place-items: center;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #e9ebf1;
  color: #8b91a3;
}

.face--answer {
  grid-area: 2 / 3;
  background: #fff;
  box-shadow: 0 2px 12px rgb(0 0 0 / 15%);
  color: var(--color-primary);
}

dt,
dd {
  margin: 0;
  padding: 16px 28px;
  border-radius: 18px;
  font-size: 16px;
}

dt {
  grid-area: 1 / 2;
  justify-self: start;
  background: #eef0f5;
  font-weight: 700;
}

dd {
  grid-area: 2 / 2;
  background: linear-gradient(#fff6ed, #fbe0c9);
  line-height: 1.5;
}

.guarantee {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  max-width: 800px;
  margin-inline: auto;
}

.guarantee > * {
  min-height: 260px;
  overflow: hidden;
  border-radius: 14px;
}

.guarantee ul {
  display: grid;
  align-content: center;
  gap: 12px;
  padding: 24px 40px;
  background: var(--color-surface);
  font-size: 15px;
  list-style: disc;
}

@media (max-width: 767px) {
  .groups li {
    height: 340px;
  }

  dl > div {
    grid-template-columns: 48px 1fr 48px;
    gap: 10px;
  }

  .face {
    width: 48px;
    height: 48px;
  }

  .guarantee {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
