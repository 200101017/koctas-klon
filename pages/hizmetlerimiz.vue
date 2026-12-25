<script setup lang="ts">
const title = 'Hizmetlerimiz'
const description = 'Montaj, ölçüye göre kesim, boya karıştırma ve mağazadan teslim hizmetleri.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const services = [
  { icon: 'tools', title: 'Montaj ve Kurulum', text: 'Mobilya, avize, batarya gibi ürünler için seçili illerde montaj desteği.' },
  { icon: 'store', title: 'Mağazadan Teslim', text: 'İnternetten sipariş verin, ürününüzü kargo ücreti ödemeden mağazadan alın.' },
  { icon: 'home', title: 'Ölçüye Göre Kesim', text: 'Ahşap panel ve tezgahlar verdiğiniz ölçülere göre hazırlanır.' },
  { icon: 'map', title: 'Boya Karıştırma', text: 'Katalogdan seçtiğiniz renk mağazada sizin için hazırlanır.' },
  { icon: 'truck', title: 'Büyük Ürün Taşıma', text: 'Ağır ve hacimli ürünler için adrese teslim seçeneği.' },
  { icon: 'return', title: 'Kolay İade', text: 'Uygun ürünleri 14 gün içinde iade edebilirsiniz.' },
]
</script>

<template>
  <InfoPage :title="title" intro="Ürünü seçmekten evinizde kullanmaya başlamaya kadar yanınızdayız.">
    <ul class="services">
      <li v-for="service in services" :key="service.title">
        <BaseIcon :name="service.icon" :size="34" />
        <h2>{{ service.title }}</h2>
        <p>{{ service.text }}</p>
      </li>
    </ul>
  </InfoPage>
</template>

<style scoped>
.services {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
}

li {
  padding: 24px 20px;
  border-radius: 4px;
  background: var(--color-primary-soft);
}

svg {
  color: var(--color-primary);
}

h2 {
  margin-block: 12px 6px;
  font-size: 16px;
}
</style>
