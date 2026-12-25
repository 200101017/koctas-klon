<script setup lang="ts">
const title = 'B2B Satış'
const description = 'Şirketinizin ofis, mağaza ve şantiye ihtiyaçları için kurumsal alışveriş.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const photo = (name: string) => ({ name, icon: '🏢', background: 'var(--color-primary-soft)' })
const cards = [
  { image: 'kampanya-kart-indirimi', title: 'Sarf Malzeme Satışları', text: 'Temizlik, hırdavat ve iş güvenliği ürünlerini düzenli olarak tek yerden karşılayın.' },
  { image: 'banner-b9', title: 'Proje Bazlı Satışlar', text: 'Ofis, otel veya mağaza projenizin ürün listesini birlikte hazırlayalım.' },
  { image: 'banner-b3', title: 'Kurumsal Kimlik Ürünleri', text: 'Şubelerinizin aynı görünmesi için gereken yapı malzemelerini her noktaya ulaştıralım.' },
  { image: 'banner-b5', title: 'Hediye Kart Satışları', text: 'Çalışanlarınıza ve iş ortaklarınıza toplu hediye kartı alın.' },
  { image: 'vitrin-p13', title: 'Kamp Ürünleri Satışları', text: 'Etkinlik ve kampanyalarınız için toplu kamp sandalyesi, çadır ve bahçe ürünleri.' },
]
const gallery = ['vitrin-p18', 'vitrin-p17', 'vitrin-p20', 'banner-b8']
</script>

<template>
  <div class="background">
    <div class="container page">
      <header>
        <h1>İşletmenizin Tüm İhtiyaçları İçin<br>Kurumsal Çözümler</h1>
        <p>Teklif için: <b>b2b@example.com</b></p>
        <p>Pazaryeri işlemleri için: <b>satici@example.com</b></p>
      </header>
      <ul class="cards">
        <li v-for="card in cards" :key="card.title">
          <span><BaseImage :image="photo(card.image)" :alt="card.title" /></span>
          <h2>{{ card.title }}</h2>
          <p>{{ card.text }}</p>
        </li>
      </ul>
    </div>
    <section class="container box">
      <h2>Projelerden Örnek Görseller</h2>
      <div class="gallery"><span v-for="name in gallery" :key="name"><BaseImage :image="photo(name)" alt="Örnek proje" /></span></div>
    </section>
    <div class="container box"><ApplicationForm type="b2b" title="Kurumsal hesap başvurusu" /></div>
  </div>
</template>

<style scoped>
.background {
  padding-bottom: 48px;
  background: var(--color-surface);
}

.page,
.box {
  padding-inline: 0;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 15%);
}

header {
  padding: 40px 24px;
  background: var(--color-primary);
  color: #fff;
  font-size: 20px;
  line-height: 1.7;
  text-align: center;
}

h1 {
  margin-bottom: 20px;
  font-size: 46px;
  line-height: 1.4;
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px 20px;
  padding: 40px 50px;
}

.cards li {
  padding-bottom: 24px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 20%);
  font-size: 18px;
  text-align: center;
}

.cards li:last-child {
  grid-column: 1 / -1;
}

.cards span {
  display: block;
  height: 240px;
}

.cards h2 {
  padding: 8px;
  background: var(--color-primary);
  color: #fff;
  font-size: 18px;
}

.cards p {
  padding: 20px 16px 0;
  line-height: 1.5;
}

.box {
  margin-top: 40px;
  padding: 24px 36px 40px;
}

.box > h2 {
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-primary);
  font-size: 24px;
  text-align: center;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
}

.gallery span {
  height: 170px;
  overflow: hidden;
  border: 2px solid var(--color-primary);
  border-radius: 8px;
}

@media (max-width: 767px) {
  h1 {
    font-size: 26px;
  }

  .cards {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px 16px;
  }

  .box {
    padding: 20px 16px;
  }
}
</style>
