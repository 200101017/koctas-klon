<script setup lang="ts">
import type { AvatarLook, FaqItem } from '~/types/content'

const title = 'Hizmetlerimiz'
const description = 'Mobilya, mutfak, banyo ve diğer montaj hizmetleri.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const photo = (name: string) => ({ name, icon: '🛠️', background: 'var(--color-primary-soft)' })
const groups = [
  { title: 'Mobilya', image: 'hizmet-mobilya', tags: ['Gardrop', 'Ayakkabılık, raf sistemleri', 'Portmanto ve Vestiyer', 'Genç Odası Mobilyaları', 'Bahçe Mobilyaları', 'Mutfak Masa Sandalye Seti', 'Çalışma Masası ve Kitaplık', 'Yatak Odası Takımı', 'TV Ünitesi', 'Bahçe Mobilyaları, Salıncaklar'] },
  { title: 'Mutfak ve Banyo', image: 'hizmet-mutfak', tags: ['Lavabo', 'Duş Teknesi', 'Klozet, Klozet Kapağı', 'Banyo Dolabı', 'Mutfak Dolabı ve Tezgah', 'Batarya ve Duş Masaj Sistemi', 'Eviye ve Batarya', 'Metal Aksesuarlar', 'Duşakabin'] },
  { title: 'Diğer Montaj Hizmetleri', image: 'hizmet-diger', tags: ['İç ve Dış Mekan Kapılar', 'Kombi ve Şofbenler', 'Avizeler ve Tavan Vantilatörleri', 'Anahtar Teslim Tadilat', 'Otel ve Site Tadilatları', 'Özel İmalat Mobilya Çözümleri', 'B2B ve Kurumsal Hizmetler', 'Parke ve Seramik İşçiliği'] },
]
const questions: (FaqItem & { look: AvatarLook })[] = [
  { question: 'Montaj ücretli mi?', answer: 'Evet, montaj ücretli bir hizmettir. Ürünün yanında montajı da sepetinize eklemeniz gerekir.', look: { background: '#b9ad6a', skin: '#efbf9d', hair: '#a4693a', shirt: '#36414f', hasBeard: true } },
  { question: 'Montaj hizmetlerini nasıl satın alabilirim?', answer: 'Ürünle birlikte montajı da sepete ekleyebilirsiniz. Parke, seramik, kombi ve tadilat gibi keşif isteyen işler ile toplu talepler için size en yakın mağazadan bilgi alın.', look: { background: '#d8d5cd', skin: '#eab795', hair: '#3d2a22', shirt: '#23252b', hasLongHair: true } },
  { question: 'Montaj randevumu nasıl oluşturabilirim?', answer: 'Ürün elinize ulaştıktan sonra hesabınızdaki siparişlerim bölümünden veya müşteri hizmetlerini arayarak randevu alabilirsiniz.', look: { background: '#c9c3bb', skin: '#e6b08c', hair: '#77706b', shirt: '#2b3442', hasBeard: true, hasGlasses: true } },
  { question: 'Eski mobilyamı alıyor musunuz?', answer: 'Hayır, hizmet yalnızca yeni ürünün kurulumunu kapsar. Eski ürünün sökülmesi ayrıca ücretlendirilir.', look: { background: '#8d9aa0', skin: '#dba27c', hair: '#2a211d', shirt: '#7ba3cf' } },
  { question: 'Montaj Hizmeti Nerelerde Bulunmaktadır?', answer: 'Koçtaş ve Koçtaş Fix mağazalarının olduğu şehirlerde verilir. Kapsam döneme ve ürün grubuna göre değişebilir.', look: { background: '#8b8b8d', skin: '#f2c8ab', hair: '#4a2c22', shirt: '#1f1f24', hasLongHair: true } },
]
const rules = [
  'İşçilik iki yıl boyunca garantilidir.',
  'Garanti yalnızca Koçtaş ekiplerinin yaptığı montajları kapsar.',
  'Arıza üründen kaynaklanıyorsa üretici garantisi geçerlidir.',
  'Tamamlanan montaj iade edilemez.',
  'Montajı en geç bir gün önceden iptal edebilirsiniz.',
  'Montaj alanını hazır hale getirmek müşterinin sorumluluğundadır.',
  'Randevu günü adreste kimse yoksa hizmet verilmiş sayılır.',
]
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
        <span class="face"><PersonAvatar :look="item.look" /></span>
        <dt>{{ item.question }}</dt>
        <dd>{{ item.answer }}</dd>
        <span class="face face--answer"><BaseLogo variant="house" /></span>
      </div>
    </dl>
    <h2>Garanti ve Diğer Hususlar</h2>
    <div class="guarantee">
      <span><BaseImage :image="photo('hizmet-garanti')" alt="Evinde oturan mutlu bir çift" /></span>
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
  gap: 4px;
  max-width: 800px;
  margin: 0 auto 56px;
}

dl > div {
  display: grid;
  grid-template-columns: 90px 1fr 90px;
  column-gap: 20px;
}

.face {
  grid-row: 1 / span 2;
  align-self: start;
  width: 90px;
  height: 90px;
  margin-top: 42px;
  border-radius: 50%;
}

.face--answer {
  display: grid;
  grid-area: 3 / 3;
  place-items: center;
  margin-top: 0;
  box-shadow: 0 2px 12px rgb(0 0 0 / 15%);
}

dt,
dd {
  position: relative;
  margin: 0;
  padding: 16px 30px;
  border-radius: 28px;
  color: #000;
  font-size: 16px;
}

dt {
  grid-area: 1 / 2;
  justify-self: start;
  background: linear-gradient(#fff, #e2e5ea);
  font-weight: 700;
}

dd {
  grid-area: 2 / 2;
  margin: 20px 0 0 80px;
  background: linear-gradient(#fff, #f8e2cd);
  line-height: 1.3;
}

/* Balonun köşesindeki iki küçük daire */
dt::before,
dd::before {
  position: absolute;
  bottom: -8px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: currentcolor;
  box-shadow: 13px 12px 0 -3px currentcolor;
  content: '';
}

dt::before {
  left: -9px;
  box-shadow: -13px 12px 0 -3px currentcolor;
  color: #dfe3e8;
}

dd::before {
  right: -9px;
  color: #f8e2cd;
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
    column-gap: 14px;
  }

  dd {
    margin-left: 0;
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
