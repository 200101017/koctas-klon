<script setup lang="ts">
useHead({
  titleTemplate: (title) => (title && title !== 'Koçtaş' ? `${title} | Koçtaş` : 'Koçtaş'),
})
// Sayfaların kendi başlık ve açıklamasına ek olarak her sayfada aynı olan Open Graph etiketleri
useSeoMeta({ ogSiteName: 'Koçtaş', ogType: 'website', ogLocale: 'tr_TR' })

const ui = useUiStore()
const route = useRoute()
// Sayfa değişince açık menü ve pencereler kapanır
watch(() => route.fullPath, () => ui.closeMenus())
</script>

<template>
  <a class="skip-link" href="#icerik">İçeriğe geç</a>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ScrollTopButton v-if="route.path !== '/kundu'" />
  <QuickViewModal />
  <AddedToCartModal />
  <WelcomeModal />
</template>
