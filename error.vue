<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (isNotFound.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu'))
const text = computed(() =>
  isNotFound.value ? 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.' : 'Şu an sayfayı gösteremiyoruz. Lütfen biraz sonra tekrar deneyin.',
)

useHead({ titleTemplate: '%s | Koçtaş' })
useSeoMeta({ title, robots: 'noindex' })

const reload = () => window.location.reload()
</script>

<template>
  <NuxtLayout name="default">
    <div class="container error">
      <strong aria-hidden="true">{{ error.statusCode }}</strong>
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="error__actions">
        <BaseButton @click="clearError({ redirect: '/' })">Ana Sayfaya Dön</BaseButton>
        <BaseButton v-if="!isNotFound" variant="outline" @click="reload">Tekrar Dene</BaseButton>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding-block: 72px 96px;
  text-align: center;
}

strong {
  color: var(--color-primary);
  font-size: 88px;
  line-height: 1;
}

.error__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 12px;
}
</style>
