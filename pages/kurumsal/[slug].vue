<script setup lang="ts">
import { corporatePages } from '~/config/corporate'

// Kısa alt sayfalar tek dosyadan üretilir; kendi dosyası olan adresler (ör. kariyer.vue) önceliklidir
const page = corporatePages.find((item) => item.slug === useRoute().params.slug)
if (!page) throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })

const { title } = page
const description = page.sections[0]?.paragraphs?.[0] ?? title
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <InfoPage :title="title" :sections="page.sections">
    <small>Bu metin örnektir, resmî bir belge değildir.</small>
  </InfoPage>
</template>

<style scoped>
small {
  color: var(--color-muted);
}
</style>
