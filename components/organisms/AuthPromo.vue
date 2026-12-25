<script setup lang="ts">
const advantages = ['Binlerce yeni ürün', 'Üyelere özel indirimler', 'Mağazadan ücretsiz teslim alma', 'Kolay ve hızlı iade']
const stores = ['apple', 'google', 'huawei'] as const
</script>

<template>
  <aside class="promo">
    <h2>Avantajlı Alışverişin Adresi Koçtaş!</h2>
    <ul>
      <li v-for="item in advantages" :key="item">{{ item }}</li>
    </ul>
    <h3>Mobil Uygulamada<br>Her Şey Daha Pratik!</h3>
    <div class="app">
      <img src="/qr-mobil-uygulama.svg" alt="Mobil uygulama sayfasının QR kodu" width="122" height="122">
      <div class="stores"><StoreBadge v-for="store in stores" :key="store" :store="store" /></div>
    </div>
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

.app {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 4px;
  background: #fff;
}

.stores {
  display: grid;
  gap: 8px;
}

.stores :deep(.badge) {
  height: 35px;
}
</style>
