<script setup lang="ts">
const { getProducts } = useCatalog()
const { data: products } = await useAsyncData('live-products', async () => (await getProducts({ discounted: 'true', inStock: 'true', pageSize: 12 })).data)

const title = "Koçtaş Live"
const description = 'Ürün tanıtımları ve uygulamalı anlatımların yayın akışı.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const cover = { name: 'banner-b1', icon: '🎥', background: '#222' }
// Örnek yayın akışı
const schedule = [
  { day: 'Salı', time: '20.00', title: 'Duvar boyama: hazırlıktan son kata' },
  { day: 'Perşembe', time: '20.30', title: 'Küçük salonlarda yerleşim' },
  { day: 'Cumartesi', time: '14.00', title: 'Evde ilk matkap kullanımı' },
]
</script>

<template>
  <div>
    <div class="container live">
      <AppBreadcrumb :items="[{ label: title }]" />
      <h1>koçtaş<b>live</b></h1>
      <div class="stage">
        <div class="screen">
          <BaseImage :image="cover" alt="Yayın kapağı" priority />
          <p><strong>Şu an yayın yok</strong>Sıradaki yayınlar yandaki listede</p>
        </div>
        <section>
          <h2>Yayın akışı</h2>
          <ul>
            <li v-for="item in schedule" :key="item.title"><small>{{ item.day }} · {{ item.time }}</small><b>{{ item.title }}</b></li>
          </ul>
        </section>
      </div>
    </div>
    <ProductSlider v-if="products?.length" title="Yayın Fırsatları" to="/kampanya/firsat-urunleri" :products="products" />
  </div>
</template>

<style scoped>
.live {
  margin-bottom: 40px;
}

.live + * {
  margin-bottom: 56px;
}

h1 {
  margin-bottom: 16px;
  color: var(--color-primary);
  font-size: 32px;
}

h1 b {
  color: var(--color-text-strong);
}

.stage {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 24px;
}

.screen {
  position: relative;
  height: 420px;
  overflow: hidden;
  border-radius: 6px;
}

.screen p {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 8px;
  background: rgb(0 0 0 / 60%);
  color: #fff;
  text-align: center;
}

.screen strong {
  font-size: 28px;
}

h2 {
  margin-bottom: 12px;
  font-size: 20px;
}

li {
  display: grid;
  gap: 4px;
  padding-block: 16px;
  border-bottom: 1px solid var(--color-border);
}

small {
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .stage {
    grid-template-columns: minmax(0, 1fr);
  }

  .screen {
    height: 240px;
  }
}
</style>
