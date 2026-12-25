<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Medya Merkezi'
const description = 'Haberler, duyurular ve basın iletişimi.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Örnek duyurular
const news = [
  { date: '2026-12-15', title: 'Kış hazırlığı ürünleri vitrinde', text: 'Isıtıcılardan yalıtım malzemelerine kadar kış ürünleri tek sayfada toplandı.', to: '/kategori/isitma-ve-sogutma' },
  { date: '2026-12-01', title: 'Yılbaşı süsleri raflarda', text: 'Ağaç, ışık ve sofra ürünlerinden oluşan yılbaşı seçkisi satışa çıktı.', to: '/kampanyalar' },
  { date: '2026-11-10', title: 'Mağazadan ücretsiz teslim başladı', text: 'İnternetten verilen siparişler artık seçilen mağazadan alınabiliyor.', to: '/magazalar' },
]
const sections: InfoSection[] = [
  {
    title: 'Basın iletişimi',
    paragraphs: ['Görüş ve röportaj talepleriniz için basin@example.com adresini kullanabilirsiniz (örnek adres).'],
  },
]
</script>

<template>
  <InfoPage :title="title" intro="Kampanya ve etkinliklerimizle ilgili duyuruları burada bulabilirsiniz." :sections="sections">
    <ul class="news">
      <li v-for="item in news" :key="item.title">
        <small>{{ formatDate(item.date) }}</small>
        <h2>{{ item.title }}</h2>
        <p>{{ item.text }}</p>
        <NuxtLink :to="item.to">Devamı</NuxtLink>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.news {
  display: grid;
  gap: 16px;
}

li {
  padding: 20px;
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-primary);
}

small {
  color: var(--color-muted);
}

h2 {
  font-size: 18px;
}

a {
  color: var(--color-primary);
  text-decoration: underline;
}
</style>
