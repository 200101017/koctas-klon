<script setup lang="ts">
import { faqGroups } from '~/config/faq'

const title = 'Yardım'
const description = 'Sipariş, ödeme, teslimat ve üyelikle ilgili en çok sorulan soruların yanıtları.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title">
    <div class="groups">
      <details v-for="group in faqGroups" :key="group.title" class="group">
        <summary>{{ group.title }} <BaseIcon name="plus" :size="16" /></summary>
        <details v-for="item in group.items" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </details>
    </div>
  </InfoPage>
</template>

<style scoped>
.groups {
  display: grid;
  gap: 6px;
}

.group > summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 12px;
  background: #ededed;
  font-weight: 700;
}

summary {
  padding: 14px 12px;
  font-weight: 500;
  cursor: pointer;
}

details details {
  border-bottom: 1px solid var(--color-border);
}

details details[open] summary {
  color: var(--color-primary);
}

p {
  padding: 0 12px 14px;
}
</style>
