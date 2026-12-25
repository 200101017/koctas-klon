<script setup lang="ts">
import type { InfoSection } from '~/types/content'

const title = 'Tedarikçi İlişkileri'
const description = 'Tedarikçilerimizle nasıl çalıştığımızı öğrenin.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const sections: InfoSection[] = [
  { title: 'Beklentilerimiz', items: ['Ürün kalitesinin belgelenmesi', 'Zamanında teslimat', 'Çalışma ve çevre kurallarına uyum'] },
  { title: 'Başvuru süreci', paragraphs: ['Formu doldurmanızın ardından ürün grubunuzdan sorumlu ekip başvurunuzu değerlendirir.'] },
]
</script>

<template>
  <InfoPage :title="title" :sections="sections">
    <BaseButton class="apply" variant="dark" @click="navigateTo('/tedarikci-basvuru-formu')">Tedarikçi Başvuru Formu</BaseButton>
  </InfoPage>
</template>

<style scoped>
.apply {
  justify-self: start;
}
</style>
