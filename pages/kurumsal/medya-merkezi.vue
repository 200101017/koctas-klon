<script setup lang="ts">
const title = 'Medya Merkezi'
const description = 'Haberler, kurumsal kimlik ve videolar.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kampanya-kart-indirimi', icon: '📰', background: 'var(--color-primary-soft)' }
</script>

<template>
  <InfoPage :title="title">
    <PageBanner :image="image" :label="title" />
    <CorporateTiles group="medya-merkezi" filled :columns="3" />
  </InfoPage>
</template>
