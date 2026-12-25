<script setup lang="ts">
import { pagesOf } from '~/config/corporate'

const title = 'Politikalarımız'
const description = 'Politika, ilke ve bilgilendirme metinlerimizin listesi.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const pages = pagesOf('politikalarimiz')
const linksOf = (category: string) => pages.filter((page) => page.category === category).map((page) => ({ label: page.title, to: `/kurumsal/${page.slug}` }))
const groups = [
  { title: 'Politikalar ve İlkeler', links: [{ label: 'Etik İlkeler', to: '/kurumsal/etik-ilkeler' }, ...linksOf('Politikalar ve İlkeler'), { label: 'Kişisel Verilerin Korunması', to: '/kurumsal/kisisel-verilerin-korunmasi' }] },
  { title: 'Yönetim Sistemleri ve Sertifikalar', links: linksOf('Yönetim Sistemleri ve Sertifikalar') },
  { title: 'Bilgilendirme ve Başvuru Dokümanları', links: [{ label: 'Müşteri Aydınlatma Metni', to: '/kurumsal/aydinlatma-metni' }, ...linksOf('Bilgilendirme ve Başvuru Dokümanları'), { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' }] },
]
</script>

<template>
  <InfoPage :title="title">
    <section v-for="group in groups" :key="group.title">
      <h2>{{ group.title }}</h2>
      <NuxtLink v-for="link in group.links" :key="link.to" :to="link.to">{{ link.label }} <BaseIcon name="file" :size="24" /></NuxtLink>
    </section>
  </InfoPage>
</template>

<style scoped>
h2 {
  margin-bottom: 8px;
  font-size: 17px;
}

a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 12px;
  border-bottom: 1px solid #f1f1f1;
  font-size: 13px;
}

svg {
  color: var(--color-error);
}
</style>
