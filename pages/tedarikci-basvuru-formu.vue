<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Tedarikçi Başvuru Formu'
const description = 'Ürünlerinizi mağazalarımızda satmak için başvurun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kategori-boya-malzemeleri', icon: '🤝', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'check', title: 'Açık ölçütler', text: 'Başvurular kalite, fiyat ve teslimat gücüne göre değerlendirilir.' },
  { icon: 'shield', title: 'Kalite belgeleri', text: 'Ürününüzün gerekli belgelerini hazır bulundurun.' },
  { icon: 'headset', title: 'Geri bildirim', text: 'Sonuç ne olursa olsun size dönüş yapılır.' },
]
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Birlikte çalışalım" :image="image" :features="features">
    <ApplicationForm type="supplier" title="Tedarikçi başvurusu" />
  </LandingPage>
</template>
