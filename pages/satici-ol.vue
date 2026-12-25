<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Koçtaş\'ta Satıcı Ol'
const description = 'Ürünlerinizi ev ve yapı ürünleri arayan müşterilerle buluşturun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kampanya-kart-indirimi', icon: '🏪', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'store', title: 'Kendi mağazanız', text: 'Ürünleriniz mağaza adınızla listelenir.' },
  { icon: 'truck', title: 'Kolay kargo', text: 'Siparişleri tek ekrandan hazırlayın.' },
  { icon: 'card', title: 'Düzenli ödeme', text: 'Satışlarınızın ödemesi belirli günlerde yapılır.' },
]
const steps = ['Başvuru formunu doldurun', 'Belgelerinizi iletin', 'Ürünlerinizi yükleyin', 'Satışa başlayın']
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Mağazanızı açın, satışa başlayın" :image="image" :features="features" :steps="steps">
    <ApplicationForm type="seller" title="Satıcı başvurusu" />
  </LandingPage>
</template>
