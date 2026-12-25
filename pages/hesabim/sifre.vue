<script setup lang="ts">
useSeoMeta({ title: 'Şifre İşlemlerim', robots: 'noindex' })

const { hasPassword } = useAuth()
// Google ile giriş yapanların değiştirecek bir şifresi yoktur
const { data: canChangePassword, status, error, refresh } = useAsyncData('has-password', hasPassword, { lazy: true })
const passwordFormKey = ref(0)
</script>

<template>
  <section>
    <h1 class="account-title">Şifre İşlemlerim</h1>
    <EmptyState v-if="error" icon="⚠️" title="Bilgiler yüklenemedi" text="Bağlantınızı kontrol edin.">
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </EmptyState>
    <BaseSkeleton v-else-if="status !== 'success'" class="skeleton" />
    <!-- Anahtar değişince form boş hâliyle yeniden oluşur -->
    <PasswordForm v-else-if="canChangePassword" :key="passwordFormKey" @changed="passwordFormKey++" />
    <p v-else>Google ile giriş yaptığınız için burada değiştirilecek bir şifreniz yok.</p>
  </section>
</template>

<style scoped>
.skeleton {
  height: 220px;
}
</style>
