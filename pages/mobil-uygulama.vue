<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Mobil Uygulama'
const description = 'Alışverişinizi telefonunuzdan takip edin, uygulamaya özel fırsatları görün.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kampanya-uygulama-indirimi', icon: '📱', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'card', title: 'Özel fırsatlar', text: 'Yalnızca uygulamada geçerli kampanyalar.' },
  { icon: 'truck', title: 'Sipariş takibi', text: 'Siparişinizin durumunu anında görün.' },
  { icon: 'search', title: 'Kolay arama', text: 'Aradığınız ürünü birkaç dokunuşla bulun.' },
]
const steps = ['Uygulama mağazasını açın', '"Koçtaş" yazıp aratın', 'Uygulamayı indirin', 'Hesabınızla giriş yapın']
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Koçtaş cebinizde" :image="image" :features="features" :steps="steps" />
</template>
