<script setup lang="ts">
const advantages = ['Binlerce yeni ürün', 'Üyelere özel indirimler', 'Mağazadan ücretsiz teslim alma', 'Kolay ve hızlı iade']
const stores = ['App Store', 'Google Play', 'AppGallery']
</script>

<template>
  <aside class="promo">
    <h2>Avantajlı Alışverişin Adresi Koçtaş!</h2>
    <ul>
      <li v-for="item in advantages" :key="item">{{ item }}</li>
    </ul>
    <h3>Mobil Uygulamada<br>Her Şey Daha Pratik!</h3>
    <NuxtLink to="/mobil-uygulama" aria-label="Mobil uygulama sayfası">
      <span v-for="store in stores" :key="store"><small>İndirin</small>{{ store }}</span>
    </NuxtLink>
  </aside>
</template>

<style scoped>
.promo {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 20px;
  padding-top: 40px;
  color: #fff;
}

h2 {
  font-size: 26px;
}

h3 {
  font-size: 21px;
}

ul {
  padding-left: 40px;
  font-size: 16px;
  line-height: 1.55;
  list-style: disc;
}

a {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px;
  border-radius: 4px;
  background: #fff;
}

span {
  padding: 5px 16px;
  border-radius: 4px;
  background: #000;
  font-weight: 500;
}

small {
  display: block;
  font-size: 9px;
}
</style>
