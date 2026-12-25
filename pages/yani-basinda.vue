<script setup lang="ts">
import type { Feature } from '~/types/content'
import { storeList } from '~/config/stores'

const title = 'Yanı Başında'
const description = 'İnternetten sipariş verin, yakınınızdaki mağazadan ücretsiz alın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'banner-b3', icon: '📍', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'cart', title: 'Sepette seçin', text: 'Ürünün altında "Mağazadan Ücretsiz Teslim Al" seçeneğini işaretleyin.' },
  { icon: 'store', title: 'Hazırlansın', text: 'Mağaza ekibi ürününüzü sizin için ayırır.' },
  { icon: 'check', title: 'Teslim alın', text: 'Sipariş numaranızla mağazadan alın, kargo ödemeyin.' },
]
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Siparişiniz yanı başınızda" :image="image" :features="features">
    <section>
      <h2>Teslim noktaları</h2>
      <ul class="points">
        <li v-for="store in storeList" :key="store.name"><BaseIcon name="pin" /> <span><b>{{ store.name }}</b><br>{{ store.district }} / {{ store.city }} · {{ store.hours }}</span></li>
      </ul>
    </section>
  </LandingPage>
</template>

<style scoped>
h2 {
  margin-bottom: 16px;
  font-size: 22px;
}

.points {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}

.points li {
  display: flex;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

svg {
  color: var(--color-primary);
}
</style>
