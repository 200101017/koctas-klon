<script setup lang="ts">
useSeoMeta({ title: 'Tercihlerim', robots: 'noindex' })

const links = [
  { title: 'Mesaj izinleri', text: 'Kampanya ve indirim mesajlarını açın veya kapatın.', to: '/hesabim/mesajlarim' },
  { title: 'Çerez tercihleri', text: 'Sitede hangi çerezlerin kullanılacağını seçin.', to: '/cerez-tercihleri' },
  { title: 'Favori kategori', text: 'İlgilendiğiniz kategoriyi profilinizden değiştirin.', to: '/hesabim/profil' },
]
</script>

<template>
  <section>
    <h1 class="account-title">Tercihlerim</h1>
    <NuxtLink v-for="link in links" :key="link.to" :to="link.to"><span><b>{{ link.title }}</b>{{ link.text }}</span> <BaseIcon name="chevron-right" /></NuxtLink>
  </section>
</template>

<style scoped>
a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 12px;
  border-bottom: 1px solid var(--color-border);
}

b {
  display: block;
  font-size: 16px;
}
</style>
