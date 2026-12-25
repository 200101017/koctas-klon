<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Kariyer'
const description = 'Mağaza, depo ve genel müdürlük ekiplerimize katılın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'banner-b5', icon: '👋', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'tools', title: 'İşi yerinde öğrenin', text: 'Yeni başlayanlara ürün ve hizmet eğitimi verilir.' },
  { icon: 'user', title: 'Yükselme fırsatı', text: 'Açık pozisyonlar önce ekip içinde duyurulur.' },
  { icon: 'home', title: 'Çalışan indirimi', text: 'Eviniz için alışverişte size özel fiyatlar.' },
]
// Örnek ilanlar
const jobs = [
  { title: 'Satış Danışmanı', city: 'İstanbul', type: 'Tam zamanlı' },
  { title: 'Depo Görevlisi', city: 'Ankara', type: 'Tam zamanlı' },
  { title: 'Boya Reyonu Uzmanı', city: 'İzmir', type: 'Tam zamanlı' },
  { title: 'Hafta Sonu Kasa Görevlisi', city: 'Bursa', type: 'Yarı zamanlı' },
]
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Ekibimize katılın" :image="image" :features="features">
    <ApplicationForm type="career" title="Genel başvuru" />
    <section>
      <h2>Açık pozisyonlar</h2>
      <ul class="jobs">
        <li v-for="job in jobs" :key="job.title"><b>{{ job.title }}</b><span>{{ job.city }}</span><span>{{ job.type }}</span></li>
      </ul>
    </section>
  </LandingPage>
</template>

<style scoped>
h2 {
  margin-bottom: 16px;
  font-size: 22px;
}

.jobs li {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-bottom: 0;
}

.jobs li:last-child {
  border-bottom: 1px solid var(--color-border);
}
</style>
