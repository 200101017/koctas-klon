<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <AppModal v-model="ui.isWelcomeOpen" variant="notice" title="Üyeliğiniz oluşturuldu" hide-title>
    <p>Tebrikler! Üyeliğiniz başarıyla oluşturuldu. İyi alışverişler.</p>
    <BaseButton variant="success" @click="ui.isWelcomeOpen = false">Kapat</BaseButton>
  </AppModal>
</template>

<style scoped>
p {
  padding: 20px 40px;
  border-bottom: 1px solid var(--color-border);
  font-size: 20px;
  font-weight: 700;
  text-align: center;
}

.button {
  display: flex;
  margin: 14px auto;
}
</style>
