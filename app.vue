<script setup lang="ts">
useHead({
  titleTemplate: (title) => (title && title !== 'Koçtaş' ? `${title} | Koçtaş` : 'Koçtaş'),
})
// Sayfaların kendi başlık ve açıklamasına ek olarak her sayfada aynı olan Open Graph etiketleri
useSeoMeta({ ogSiteName: 'Koçtaş', ogType: 'website', ogLocale: 'tr_TR' })
</script>

<template>
  <a class="skip-link" href="#icerik">İçeriğe geç</a>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
