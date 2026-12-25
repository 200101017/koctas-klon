<script setup lang="ts">
useSeoMeta({ title: 'Üyelik Bilgilerim', robots: 'noindex' })

const { auth, hasPassword } = useAuth()
// Google ile giriş yapanların değiştirecek bir şifresi yoktur
const { data: canChangePassword } = useAsyncData('has-password', hasPassword, { lazy: true })
const passwordFormKey = ref(0)
</script>

<template>
  <section v-if="auth.user">
    <h1 class="account-title">Üyelik Bilgilerim</h1>
    <ProfileForm :user="auth.user" />
    <template v-if="canChangePassword">
      <h2 class="account-title">Şifre Değiştir</h2>
      <!-- Anahtar değişince form boş hâliyle yeniden oluşur -->
      <PasswordForm :key="passwordFormKey" @changed="passwordFormKey++" />
    </template>
  </section>
</template>
