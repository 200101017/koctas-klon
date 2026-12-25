<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'B2B Satış'
const description = 'Şirketinizin ofis, mağaza ve şantiye ihtiyaçları için kurumsal alışveriş.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kategori-elektrik-malzemeleri', icon: '🏢', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'card', title: 'Kurumsal fatura', text: 'Alımlarınız şirket bilgilerinizle faturalanır.' },
  { icon: 'user', title: 'Birden çok kullanıcı', text: 'Ekibiniz aynı hesaptan talep oluşturur.' },
  { icon: 'store', title: 'Şubelere dağıtım', text: 'Her şubeye ayrı teslimat planlanır.' },
]
const steps = ['Şirket bilgilerinizi gönderin', 'Hesabınız incelensin', 'Alışverişe başlayın']
</script>

<template>
  <LandingPage :title="title" :text="description" headline="İşletmeniz için kurumsal alışveriş" :image="image" :features="features" :steps="steps">
    <ApplicationForm type="b2b" title="Kurumsal hesap başvurusu" />
  </LandingPage>
</template>
