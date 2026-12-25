<script setup lang="ts">
// Alt sayfaların hepsi bu ayarları devralır
definePageMeta({ layout: 'account', middleware: 'auth' })

// Sayfa geçişi için şablonda tek bir kök öğe (div) bulunmalı
</script>

<template>
  <div><NuxtPage /></div>
</template>
