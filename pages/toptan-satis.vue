<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Toptan Satış'
const description = 'Çok adetli alımlarınız için teklif alın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kategori-insaat-ve-izolasyon', icon: '🏗️', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'card', title: 'Adede göre fiyat', text: 'Miktar arttıkça birim fiyatı düşen teklifler.' },
  { icon: 'truck', title: 'Planlı teslimat', text: 'Ürünler şantiyenize istediğiniz tarihte gelir.' },
  { icon: 'headset', title: 'Tek muhatap', text: 'Teklifinizle baştan sona aynı kişi ilgilenir.' },
]
const steps = ['Formu doldurun', 'İhtiyaç listenizi konuşalım', 'Teklifinizi inceleyin', 'Siparişi onaylayın']
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Projenize göre toptan fiyat" :image="image" :features="features" :steps="steps">
    <ApplicationForm type="wholesale" title="Toptan satış teklifi isteyin" />
  </LandingPage>
</template>
