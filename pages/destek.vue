<script setup lang="ts">
import { faqGroups } from '~/config/faq'

const title = "Yardım ve Destek"
const description = 'Sipariş, teslimat, iade ve üyelik konularında hızlı yardım.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const topics = [
  { icon: 'truck', label: 'Siparişim nerede?', to: '/hesabim/siparisler' },
  { icon: 'return', label: 'İade ve değişim', to: '/kurumsal/iade-kosullari' },
  { icon: 'user', label: 'Üyelik bilgilerim', to: '/hesabim/profil' },
  { icon: 'card', label: 'Fatura sorgulama', to: '/fatura-sorgulama' },
  { icon: 'store', label: 'Mağazalar', to: '/magazalar' },
  { icon: 'headset', label: 'İletişim', to: '/kurumsal/iletisim' },
]

const term = ref('')
const questions = computed(() => {
  const search = term.value.trim().toLocaleLowerCase('tr-TR')
  return faqGroups
    .flatMap((group) => group.items)
    .filter((item) => `${item.question} ${item.answer}`.toLocaleLowerCase('tr-TR').includes(search))
})
</script>

<template>
  <div class="container support">
    <AppBreadcrumb :items="[{ label: title }]" />
    <div class="search">
      <h1>Size nasıl yardımcı olabiliriz?</h1>
      <BaseInput v-model="term" type="search" label="Sorularda ara" placeholder="Örneğin: kargo, taksit, şifre" />
    </div>
    <ul class="topics">
      <li v-for="topic in topics" :key="topic.to"><NuxtLink :to="topic.to"><BaseIcon :name="topic.icon" :size="34" />{{ topic.label }}</NuxtLink></li>
    </ul>
    <section>
      <h2>Sık sorulanlar</h2>
      <details v-for="item in questions" :key="item.question">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
      <EmptyState v-if="!questions.length" icon="🔍" title="Eşleşen soru yok" text="Başka bir kelime deneyin veya asistana sorun.">
        <BaseButton @click="navigateTo('/asistan')">Asistan'a Sor</BaseButton>
      </EmptyState>
    </section>
  </div>
</template>

<style scoped>
.support {
  display: grid;
  gap: 28px;
  padding-bottom: 56px;
}

.support > :first-child {
  margin-bottom: -20px;
}

.search {
  display: grid;
  justify-items: center;
  gap: 20px;
  padding: 48px 20px;
  border-radius: 6px;
  background: var(--color-primary-soft);
}

.search > input {
  max-width: 560px;
  height: 48px;
}

h1 {
  font-size: 30px;
  text-align: center;
}

h2 {
  margin-bottom: 8px;
  font-size: 22px;
}

.topics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.topics a {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 24px 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-weight: 500;
  text-align: center;
}

.topics a:hover {
  border-color: var(--color-primary);
}

.topics svg {
  color: var(--color-primary);
}

details {
  border-bottom: 1px solid var(--color-border);
}

summary {
  padding-block: 16px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
}

details p {
  padding-bottom: 16px;
  line-height: 1.6;
}
</style>
