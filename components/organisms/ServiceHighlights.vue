<script setup lang="ts">
const services = [
  { icon: 'tools', title: 'Montaj Hizmeti', to: '/hizmetlerimiz', text: 'Seçili illerde montaj desteği' },
  { icon: 'card', title: "Peşin Fiyatına 7'ye Varan Taksit", to: '/taksitler', text: 'Anlaşmalı bankalarda, 5.000 TL ve üzeri' },
  { icon: 'return', title: 'Kolay İade', to: '/kurumsal/iade-kosullari', text: '14 gün içinde iade imkanı' },
  { icon: 'shield', title: 'Güvenli Alışveriş', to: '/kurumsal/gizlilik-politikasi', text: 'Güvenli ödeme altyapısı' },
]
</script>

<template>
  <section class="container">
    <ul class="services">
      <li v-for="service in services" :key="service.title">
        <span class="services__icon"><BaseIcon :name="service.icon" :size="52" /></span>
        <b><NuxtLink :to="service.to">{{ service.title }}</NuxtLink></b>
        <span>{{ service.text }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.services {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding-block: 40px;
  border-bottom: 1px solid var(--color-border);
  text-align: center;
}

li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

b {
  font-size: 16px;
}

.services__icon {
  display: grid;
  place-items: center;
  width: 136px;
  height: 136px;
  margin-bottom: 12px;
  border: 2px dashed var(--color-primary);
  border-top-color: transparent;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .services {
    grid-template-columns: repeat(2, 1fr);
  }

  .services__icon {
    width: 96px;
    height: 96px;
  }
}
</style>
