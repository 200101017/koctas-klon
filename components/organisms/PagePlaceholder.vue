<script setup lang="ts">
// İçeriği henüz yapılmamış sayfalar yalnızca başlık gösterir
defineProps<{ title: string }>()
</script>

<template>
  <section class="container placeholder">
    <h1>{{ title }}</h1>
  </section>
</template>

<style scoped>
.placeholder {
  min-height: 360px;
  padding-block: 32px;
}

h1 {
  font-size: 26px;
}
</style>
