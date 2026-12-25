<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (isNotFound.value ? 'Bu sayfayı bulamadık' : 'Bir hata oluştu'))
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
      <div class="error__art" aria-hidden="true"><BaseIcon name="home" :size="170" /><strong>{{ error.statusCode }}</strong></div>
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="error__actions">
        <BaseButton @click="clearError({ redirect: '/' })">Ana Sayfaya Dön</BaseButton>
        <BaseButton v-if="!isNotFound" variant="outline" @click="reload">Tekrar Dene</BaseButton>
      </div>
    </div>
    <RecentlyViewed current-id="" />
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

.error__art {
  position: relative;
  color: var(--color-primary);
}

strong {
  position: absolute;
  inset: 78px 0 auto;
  font-size: 40px;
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
