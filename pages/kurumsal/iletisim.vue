<script setup lang="ts">
const title = 'İletişim'
const description = 'Siparişiniz veya ürünlerle ilgili bize ulaşmanın yolları.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

// Telefon ve e-posta örnektir, gerçek bir hatta bağlı değildir
const channels = [
  { icon: 'headset', title: 'Müşteri Hizmetleri', text: '0850 000 00 00', note: 'Her gün 09.00 – 21.00 (örnek numara)' },
  { icon: 'card', title: 'E-posta', text: 'destek@example.com', note: 'Örnek adres' },
]
const shortcuts = [
  { icon: 'truck', title: 'Siparişim nerede?', to: '/hesabim/siparisler', label: 'Siparişlerime git' },
  { icon: 'return', title: 'İade etmek istiyorum', to: '/kurumsal/iade-kosullari', label: 'İade koşulları' },
  { icon: 'store', title: 'Mağaza arıyorum', to: '/magazalar', label: 'Mağazalar' },
  { icon: 'search', title: 'Başka bir sorum var', to: '/sss', label: 'Sıkça sorulan sorular' },
]
</script>

<template>
  <InfoPage :title="title" intro="Aşağıdaki kısa yollar çoğu soruyu hemen yanıtlar. Aradığınızı bulamazsanız bize ulaşın.">
    <ul class="cards">
      <li v-for="shortcut in shortcuts" :key="shortcut.to">
        <BaseIcon :name="shortcut.icon" :size="28" />
        <h2>{{ shortcut.title }}</h2>
        <NuxtLink :to="shortcut.to">{{ shortcut.label }}</NuxtLink>
      </li>
    </ul>
    <ul class="cards">
      <li v-for="channel in channels" :key="channel.title">
        <BaseIcon :name="channel.icon" :size="28" />
        <h2>{{ channel.title }}</h2>
        <strong>{{ channel.text }}</strong>
        <span>{{ channel.note }}</span>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
}

li {
  display: grid;
  justify-items: start;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

h2 {
  font-size: 16px;
}

svg,
a {
  color: var(--color-primary);
}

a {
  text-decoration: underline;
}
</style>
