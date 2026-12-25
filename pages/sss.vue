<script setup lang="ts">
import { faqGroups } from '~/config/faq'

const title = 'Sıkça Sorulan Sorular'
const description = 'Sipariş, ödeme, teslimat ve üyelikle ilgili en çok sorulan soruların yanıtları.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title">
    <section v-for="group in faqGroups" :key="group.title">
      <h2>{{ group.title }}</h2>
      <details v-for="item in group.items" :key="item.question">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </section>
  </InfoPage>
</template>

<style scoped>
h2 {
  margin-bottom: 8px;
  font-size: 18px;
}

details {
  border-bottom: 1px solid var(--color-border);
}

summary {
  padding-block: 14px;
  font-weight: 500;
  cursor: pointer;
}

details[open] summary {
  color: var(--color-primary);
}

p {
  padding-bottom: 14px;
}
</style>
