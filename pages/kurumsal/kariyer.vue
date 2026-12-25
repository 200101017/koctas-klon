<script setup lang="ts">
const title = 'Kariyer'
const description = 'Mağaza, depo ve genel müdürlük ekiplerimize katılın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'banner-b3', icon: '👋', background: 'var(--color-primary-soft)' }
</script>

<template>
  <InfoPage :title="title">
    <PageBanner :image="image" :label="title" />
    <CorporateTiles group="kariyer" />
  </InfoPage>
</template>
