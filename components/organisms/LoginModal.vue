<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()

function finish() {
  auth.isLoginOpen = false
  emit('success')
}
// Sayfadan ayrılınca kapanır; yoksa sepete dönünce kendiliğinden açılır
onBeforeUnmount(() => {
  auth.isLoginOpen = false
})
</script>

<template>
  <AppModal v-model="auth.isLoginOpen" title="Devam etmek için giriş yapın">
    <LoginForm @success="finish" />
    <p class="join">Üye değil misiniz? <NuxtLink :to="{ path: '/kayit', query: { devam: '/odeme/teslimat' } }">Üye Ol</NuxtLink></p>
  </AppModal>
</template>

<style scoped>
.join {
  margin-top: 20px;
  text-align: center;
}

a {
  color: var(--color-primary);
  text-decoration: underline;
}
</style>
