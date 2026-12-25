<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Koçtaş Export'
const description = 'Yurt dışına yapı ve ev ürünleri satışı için bilgi alın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kategori-hirdavat-malzemeleri', icon: '🌍', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'map', title: 'Geniş ürün yelpazesi', text: 'Hırdavattan mobilyaya tek noktadan tedarik.' },
  { icon: 'truck', title: 'Sevkiyat desteği', text: 'Yükleme ve paketleme planı birlikte hazırlanır.' },
  { icon: 'shield', title: 'Belge desteği', text: 'İhracat belgelerinde yol gösterilir.' },
]
const steps = ['Ülkenizi ve ürünleri yazın', 'Teklifi değerlendirin', 'Sevkiyatı planlayalım']
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Ürünlerimiz sınırları aşıyor" :image="image" :features="features" :steps="steps">
    <ApplicationForm type="export" title="İhracat talebi gönderin" />
  </LandingPage>
</template>
