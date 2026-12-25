<script setup lang="ts">
const title = 'Hakkımızda'
const description = 'Ev, bahçe ve yapı market ürünlerini tek adreste buluşturan mağazamızı tanıyın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title"><CorporateTiles group="hakkimizda" /></InfoPage>
</template>
