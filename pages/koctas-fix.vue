<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Koçtaş Fix'
const description = 'Küçük tamir ve günlük ihtiyaçlar için mahallenizdeki mağaza.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const photo = (name: string) => ({ name, icon: '🔧', background: 'var(--color-primary-soft)' })
const features: Feature[] = [
  { icon: 'shield', title: 'Garanti', text: '' },
  { icon: 'return', title: 'İade Değişim', text: '' },
  { icon: 'truck', title: 'Nakliye', text: '' },
  { icon: 'tools', title: 'Montaj', text: '' },
]
const criteria = [
  { title: 'Genel koşullar', items: ['Cadde üzerinde, en az 8 metre cephe', 'En az 2,7 metre tavan yüksekliği', 'Dükkânın içten ve dıştan fotoğrafları'] },
  { title: 'Büyük şehirler', items: ['Zemin katta en az 250 m² alan', 'Toplamda en az 350 m² alan'] },
  { title: 'Diğer şehirler', items: ['Zemin katta en az 350 m² alan', 'Toplamda en az 500 m² alan'] },
]
</script>

<template>
  <div class="background">
    <div class="container">
      <p class="logo"><BaseIcon name="home" :size="88" /><i>Fix</i></p>
      <h1>Koçtaş Fix ile mahallenizdeyiz!</h1>
      <section>
        <span class="cover"><BaseImage :image="photo('banner-b3')" alt="Raflarda el aletleri" priority /></span>
        <div class="text">
          <p>Ampulden vidaya, boyadan bataryaya en çok aranan ürünler evinize yürüme mesafesinde.</p>
          <p>Hangi parçayı alacağınızdan emin değilseniz mağazadaki danışmanlarımıza sorabilirsiniz.</p>
          <p>Mağazada olmayan ürünü ekrandan sipariş edip evinize veya mağazaya isteyebilirsiniz.</p>
        </div>
      </section>
      <section>
        <h2>Aynı hizmetler mahallenizde</h2>
        <ul class="features"><li v-for="feature in features" :key="feature.title"><BaseIcon :name="feature.icon" :size="68" />{{ feature.title }}</li></ul>
      </section>
      <section class="rent">
        <h2>Kiralık Yeriniz mi Var?</h2>
        <p>Yeni mağazalarımız için uygun dükkân arıyoruz. Aşağıdaki koşulları sağlayan yerinizi bize bildirebilirsiniz (örnek koşullar).</p>
        <ul>
          <li v-for="group in criteria" :key="group.title"><u>{{ group.title }}</u><ul><li v-for="item in group.items" :key="item">{{ item }}</li></ul></li>
        </ul>
        <div class="buttons">
          <NuxtLink to="/destek"><BaseIcon name="pin" /> Mağaza Yeri Öner</NuxtLink>
          <NuxtLink to="/magazalar"><BaseIcon name="store" /> Mağazalarımız</NuxtLink>
        </div>
        <div class="gallery"><span v-for="name in ['kategori-hirdavat-malzemeleri', 'banner-b10', 'kategori-matkaplar']" :key="name"><BaseImage :image="photo(name)" alt="Mağaza ürünleri" /></span></div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.background {
  padding-block: 24px 20px;
  background: #dd6b32;
}

.logo {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  color: #fff;
  font-size: 34px;
}

h1 {
  margin-block: 14px 36px;
  color: #fff;
  font-size: 28px;
  text-align: center;
}

section {
  margin-bottom: 48px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 25%);
}

.cover {
  display: block;
  height: 500px;
}

.text {
  display: grid;
  gap: 14px;
  padding: 24px;
  font-size: 19px;
  text-align: center;
}

h2 {
  color: var(--color-primary);
  font-size: 23px;
}

section > h2 {
  margin-inline: 20px;
  padding-block: 28px 16px;
  border-bottom: 1px solid var(--color-primary);
  text-align: center;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  padding: 32px 20px 48px;
}

.features li {
  display: grid;
  justify-items: center;
  gap: 14px;
  color: var(--color-primary);
  font-size: 19px;
  font-weight: 700;
}

.features svg {
  color: #6d655f;
}

.rent {
  padding: 32px;
  font-size: 18px;
  line-height: 1.6;
}

.rent h2 {
  margin: 0;
  padding: 0;
  border: 0;
  text-align: left;
}

.rent > ul {
  margin-block: 16px;
  padding-left: 40px;
  list-style: disc;
}

.rent ul ul {
  padding-left: 32px;
  list-style: circle;
}

.buttons,
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px 80px;
  padding: 24px 40px;
}

.buttons a {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 700;
}

.gallery {
  gap: 24px;
}

.gallery span {
  height: 210px;
  overflow: hidden;
  border-radius: 6px;
}

@media (max-width: 767px) {
  .cover {
    height: 220px;
  }

  .rent,
  .buttons,
  .gallery {
    padding: 16px;
  }
}
</style>
