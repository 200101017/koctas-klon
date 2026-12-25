<script setup lang="ts">
const isExpanded = ref(false)
</script>

<template>
  <section class="container about">
    <h2>Koçtaş İle Evinizi Güzelleştirin!</h2>
    <p>
      Mobilyadan bahçeye, banyodan aydınlatmaya kadar evin her köşesi için aradığınız ürünleri tek yerde
      bulabilirsiniz. Kategorilere göz atın, markaları karşılaştırın ve size uygun fiyatlı seçenekleri keşfedin.
    </p>
    <p v-if="isExpanded">
      Tadilat, taşınma veya küçük bir yenileme için ihtiyaç duyduğunuz el aletleri, boya ve yapı malzemeleri de
      burada. Blog yazılarıyla fikir alabilir, hizmetler sayfasından montaj desteğini inceleyebilirsiniz.
    </p>
    <button type="button" :aria-expanded="isExpanded" @click="isExpanded = !isExpanded">
      {{ isExpanded ? 'Kısalt' : 'Daha fazla göster' }}
    </button>
  </section>
</template>

<style scoped>
.about {
  padding-block: 32px;
}

h2 {
  margin-bottom: 10px;
  font-size: 24px;
}

p {
  margin-bottom: 12px;
  font-size: 16px;
  line-height: 1.5;
}

button {
  font-weight: 500;
  text-decoration: underline;
}
</style>
