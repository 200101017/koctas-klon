<script setup lang="ts">
const title = "Asistan'a Sor"
const description = 'Aradığınız ürünü veya merak ettiğiniz konuyu asistana sorun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div class="container assistant">
    <AppBreadcrumb :items="[{ label: title }]" />
    <h1>🤖 {{ title }}</h1>
    <AssistantChat />
  </div>
</template>

<style scoped>
.assistant {
  max-width: 980px;
  padding-bottom: 56px;
}

h1 {
  margin-bottom: 20px;
  font-size: 28px;
}
</style>
