<script setup lang="ts">
// Alt sayfaların hepsi bu ayarları devralır
definePageMeta({ layout: 'account', middleware: 'auth' })
</script>

<template>
  <NuxtPage />
</template>
