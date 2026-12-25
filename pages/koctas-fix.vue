<script setup lang="ts">
import type { Feature } from '~/types/content'

const title = 'Koçtaş Fix'
const description = 'Küçük tamir ve günlük ihtiyaçlar için mahallenizdeki mağaza.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'kategori-silikon-ve-mastikler', icon: '🔧', background: 'var(--color-primary-soft)' }
const features: Feature[] = [
  { icon: 'home', title: 'Mahallenizde', text: 'Ampulden vidaya kadar acil ihtiyaçlar yürüme mesafesinde.' },
  { icon: 'tools', title: 'Hızlı destek', text: 'Hangi parçayı alacağınızı danışmanlarımıza sorun.' },
  { icon: 'store', title: 'Buradan teslim al', text: 'İnternet siparişinizi yakındaki mağazadan alın.' },
]
</script>

<template>
  <LandingPage :title="title" :text="description" headline="Küçük işler için yakın çözüm" :image="image" :features="features">
    <NuxtLink class="cta" to="/magazalar">Mağazaları gör</NuxtLink>
  </LandingPage>
</template>

<style scoped>
.cta {
  justify-self: center;
  padding: 12px 28px;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 500;
}
</style>
