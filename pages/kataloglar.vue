<script setup lang="ts">
const title = "Kataloglar"
const description = 'Sezonun öne çıkan ürünlerini konularına göre inceleyin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const background = 'var(--color-primary-soft)'
const catalogs = [
  { title: 'Yılbaşı Kataloğu', period: 'Aralık 2026', to: '/kampanya/hediye', image: { name: 'kategori-yilbasi-urunleri', icon: '🎄', background } },
  { title: 'Kış ve Isınma', period: 'Kış 2026', to: '/kategori/isitma-ve-sogutma', image: { name: 'kategori-elektrikli-isiticilar', icon: '🔥', background } },
  { title: 'Aydınlatma', period: '2026', to: '/kategori/aydinlatma-ve-elektrik', image: { name: 'kategori-avizeler', icon: '💡', background } },
  { title: 'Boya Rehberi', period: '2026', to: '/blog/duvar-boyama', image: { name: 'kategori-boya-malzemeleri', icon: '🎨', background } },
  { title: 'El Aletleri', period: '2026', to: '/kampanya/el-aletleri', image: { name: 'kategori-matkaplar', icon: '🔩', background } },
  { title: 'Halı ve Dekorasyon', period: '2026', to: '/kategori/dekorasyon-ve-ev-gerecleri', image: { name: 'kategori-halilar', icon: '🧶', background } },
]
</script>

<template>
  <InfoPage :title="title" :intro="description">
    <ul>
      <li v-for="catalog in catalogs" :key="catalog.title">
        <NuxtLink :to="catalog.to">
          <span><BaseImage :image="catalog.image" :alt="catalog.title" /></span>
          <small>{{ catalog.period }}</small>
          <b>{{ catalog.title }}</b>
        </NuxtLink>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 20px;
}

a {
  display: grid;
  gap: 4px;
}

span {
  height: 280px;
  margin-bottom: 8px;
  overflow: hidden;
  border-radius: 6px;
  box-shadow: 0 3px 12px rgb(0 0 0 / 18%);
}

small {
  color: var(--color-muted);
}
</style>
