<script setup lang="ts">
import { corporateMenu } from '~/config/corporate'

const title = 'Kurumsal'
const description = 'Kurumsal sayfaların tamamı.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title">
    <ul>
      <li v-for="link in corporateMenu" :key="link.to"><NuxtLink :to="link.to">{{ link.label }} <BaseIcon name="chevron-right" :size="16" /></NuxtLink></li>
    </ul>
  </InfoPage>
</template>

<style scoped>
a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-border);
  font-weight: 500;
}
</style>
