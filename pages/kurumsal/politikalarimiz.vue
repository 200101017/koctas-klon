<script setup lang="ts">
import { footerGroups } from '~/config/navigation'

const title = 'Politikalarımız'
const description = 'Gizlilik, iade, kullanım koşulları ve diğer politikalarımızın listesi.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Alt menüdeki liste kullanılır; bu sayfanın kendisi çıkarılır
const policies = footerGroups.find((group) => group.title === 'Politikalarımız')?.links.filter((link) => !link.bold) ?? []
</script>

<template>
  <InfoPage :title="title" intro="Alışverişle ilgili bütün kurallarımız tek sayfada.">
    <ul class="cards">
      <li v-for="link in policies" :key="link.to">
        <NuxtLink :to="link.to"><BaseIcon name="shield" :size="28" /> {{ link.label }}</NuxtLink>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
}

a {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  font-weight: 500;
}

a:hover {
  border-color: var(--color-primary);
}

svg {
  color: var(--color-primary);
}
</style>
